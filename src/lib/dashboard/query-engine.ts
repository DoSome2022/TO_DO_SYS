// lib/dashboard/query-engine.ts
import type { PrismaClient } from "@prisma/client";
import type { MetricDefinition } from "@/types/dashboard-metrics";

// ============================================================
// 🔥 輔助函數（放在最上面，供所有 case 使用）
// ============================================================

function calculateWorkloadScore(taskCount: number, todoCount: number): number {
  const total = taskCount + todoCount;
  if (total === 0) return 0;
  if (total <= 3) return 30;
  if (total <= 5) return 60;
  return 90;
}

function calculateHealthScore(project: any): number {
  let score = 100;
  
  // 延遲扣分
  const delay = calculateDelay(project);
  if (delay > 0) score -= Math.min(delay * 5, 30);
  
  // 未完成任務扣分
  const total = project.workItems?.length || 0;
  const completed = project.workItems?.filter((w: any) => w.isCompleted).length || 0;
  if (total > 0) {
    const progress = completed / total;
    if (progress < 0.3) score -= 20;
    else if (progress < 0.6) score -= 10;
  }
  
  // 無 PM 扣分
  if (!project.pm) score -= 15;
  
  return Math.max(Math.min(score, 100), 0);
}

function calculateDelay(project: any): number {
  if (!project.endDate) return 0;
  const end = new Date(project.endDate);
  const now = new Date();
  if (now > end) {
    return Math.ceil((now.getTime() - end.getTime()) / (1000 * 60 * 60 * 24));
  }
  return 0;
}

function identifyRisks(project: any): string[] {
  const risks: string[] = [];
  
  // 逾期風險
  if (calculateDelay(project) > 0) {
    risks.push('已逾期');
  }
  
  // 進度落後
  const total = project.workItems?.length || 0;
  const completed = project.workItems?.filter((w: any) => w.isCompleted).length || 0;
  if (total > 0 && completed / total < 0.3) {
    risks.push('進度嚴重落後');
  }
  
  // 無 PM
  if (!project.pm) {
    risks.push('未指派 PM');
  }
  
  // 無 Sales
  if (!project.sales) {
    risks.push('未指派 Sales');
  }
  
  return risks;
}

// ============================================================
// 🔥 主查詢函數
// ============================================================

export async function executeMetricQuery(
  db: PrismaClient,
  metric: MetricDefinition,
  input: { filters?: any; dateRange?: { start: string; end: string } }
) {
  switch (metric.key) {
    // ===== 用戶指標 =====
    case "total_users":
      return { value: await db.user.count() };
      
    case "active_users":
      return { value: await db.user.count({ where: { isActive: true } }) };
      
    // ===== 🆕 員工工作進度指標 =====
    case "staff_workload_table": {
      const activeStaff = await db.user.findMany({
        where: {
          isActive: true,
          role: { notIn: ["ADMIN", "SUPER_ADMIN"] },
        },
        select: {
          id: true,
          name: true,
          position: { select: { name: true } },
        },
      });

      const tableData = await Promise.all(
        activeStaff.map(async (staff) => {
          const totalWorkItems = await db.workItem.count({
            where: { staffId: staff.id },
          });
          const completedWorkItems = await db.workItem.count({
            where: { staffId: staff.id, isCompleted: true },
          });
          const overdueWorkItems = await db.workItem.count({
            where: {
              staffId: staff.id,
              isCompleted: false,
              deadline: { lt: new Date(), not: null },
            },
          });
          const totalTodos = await db.staff_TODO.count({
            where: { staff_id: staff.id },
          });
          const completedTodos = await db.staff_TODO.count({
            where: { staff_id: staff.id, completed: true },
          });

          return {
            員工姓名: staff.name,
            職位: staff.position?.name || "未設定",
            WorkItem總數: totalWorkItems,
            已完成工作: completedWorkItems,
            未完成工作: totalWorkItems - completedWorkItems,
            逾期工作: overdueWorkItems,
            待辦總數: totalTodos,
            待辦完成率: totalTodos > 0
              ? `${Math.round((completedTodos / totalTodos) * 100)}%`
              : "0%",
          };
        })
      );

      tableData.sort((a, b) => b.未完成工作 - a.未完成工作);

      return {
        columns: [
          { key: "員工姓名", label: "員工姓名" },
          { key: "職位", label: "職位" },
          { key: "WorkItem總數", label: "WorkItem總數" },
          { key: "已完成工作", label: "已完成工作" },
          { key: "未完成工作", label: "未完成工作" },
          { key: "逾期工作", label: "逾期工作" },
          { key: "待辦總數", label: "待辦總數" },
          { key: "待辦完成率", label: "待辦完成率" },
        ],
        rows: tableData,
      };
    }

    case "staff_overdue_summary": {
      const overdueWorkItems = await db.workItem.findMany({
        where: {
          isCompleted: false,
          deadline: { lt: new Date(), not: null },
        },
        select: {
          title: true,
          deadline: true,
          staff: { select: { name: true } },
          project: { select: { title: true } },
        },
        orderBy: { deadline: "asc" },
        take: input?.filters?.limit ?? 15,
      });

      const overdueTodos = await db.staff_TODO.findMany({
        where: {
          completed: false,
          targetDate: { lt: new Date(), not: null },
        },
        select: {
          Title: true,
          targetDate: true,
          staff: { select: { name: true } },
        },
        orderBy: { targetDate: "asc" },
        take: input?.filters?.limit ?? 15,
      });

      const list: Array<{ label: string; value: string | number }> = [];

      overdueWorkItems.forEach((item) => {
        const daysOverdue = Math.floor(
          (Date.now() - (item.deadline?.getTime() || 0)) / 86400000
        );
        list.push({
          label: `📋 ${item.title}（${item.staff?.name || "未知"}）`,
          value: `逾期 ${daysOverdue} 天`,
        });
      });

      overdueTodos.forEach((todo) => {
        const daysOverdue = Math.floor(
          (Date.now() - (todo.targetDate?.getTime() || 0)) / 86400000
        );
        list.push({
          label: `✅ ${todo.Title || "未命名待辦"}（${todo.staff?.name || "未知"}）`,
          value: `逾期 ${daysOverdue} 天`,
        });
      });

      return list;
    }

    case "staff_todo_by_employee": {
      const staffWithTodos = await db.user.findMany({
        where: {
          isActive: true,
          role: { notIn: ["ADMIN", "SUPER_ADMIN"] },
          staffTodos: { some: {} },
        },
        select: {
          id: true,
          name: true,
          _count: {
            select: {
              staffTodos: true,
            },
          },
        },
      });

      const chartData = await Promise.all(
        staffWithTodos.map(async (staff) => {
          const completed = await db.staff_TODO.count({
            where: { staff_id: staff.id, completed: true },
          });
          const total = staff._count.staffTodos;
          return {
            label: staff.name,
            value: total > 0 ? Math.round((completed / total) * 100) : 0,
          };
        })
      );

      chartData.sort((a, b) => b.value - a.value);

      return { chartData };
    }

    // ===== 🆕 專案工作進度指標 =====
    case "project_progress_table": {
      const projects = await db.project.findMany({
        where: { status: { not: "COMPLETED" } },
        select: {
          id: true,
          title: true,
          status: true,
          endDate: true,
          pm: { select: { name: true } },
          _count: {
            select: {
              phases: true,
              workItems: true,
            },
          },
        },
        orderBy: { endDate: "asc" },
      });

      const tableData = await Promise.all(
        projects.map(async (project) => {
          const completedPhases = await db.projectPhase.count({
            where: { projectId: project.id, status: "COMPLETED" },
          });
          const completedWorkItems = await db.workItem.count({
            where: { projectId: project.id, isCompleted: true },
          });

          const totalPhases = project._count.phases;
          const totalWorkItems = project._count.workItems;
          const daysRemaining = project.endDate
            ? Math.ceil((project.endDate.getTime() - Date.now()) / 86400000)
            : null;

          return {
            專案名稱: project.title,
            PM: project.pm?.name || "未指派",
            狀態: project.status === "IN_PROGRESS" ? "進行中" : project.status,
            階段完成: `${completedPhases}/${totalPhases}`,
            階段完成率: totalPhases > 0
              ? `${Math.round((completedPhases / totalPhases) * 100)}%`
              : "無階段",
            工作項完成: `${completedWorkItems}/${totalWorkItems}`,
            工作完成率: totalWorkItems > 0
              ? `${Math.round((completedWorkItems / totalWorkItems) * 100)}%`
              : "無工作項",
            剩餘天數: daysRemaining !== null
              ? daysRemaining >= 0 ? `${daysRemaining} 天` : `已逾期 ${Math.abs(daysRemaining)} 天`
              : "未設定",
          };
        })
      );

      return {
        columns: [
          { key: "專案名稱", label: "專案名稱" },
          { key: "PM", label: "PM" },
          { key: "狀態", label: "狀態" },
          { key: "階段完成", label: "階段完成" },
          { key: "階段完成率", label: "階段完成率" },
          { key: "工作項完成", label: "工作項完成" },
          { key: "工作完成率", label: "工作完成率" },
          { key: "剩餘天數", label: "剩餘天數" },
        ],
        rows: tableData,
      };
    }

    case "project_phase_status_pie": {
      const phases = await db.projectPhase.groupBy({
        by: ["status"],
        _count: { id: true },
      });

      const statusLabel: Record<string, string> = {
        PENDING: "待開始",
        IN_PROGRESS: "進行中",
        COMPLETED: "已完成",
      };

      return {
        chartData: phases.map((p) => ({
          label: statusLabel[p.status] || p.status,
          value: p._count.id,
        })),
      };
    }

    case "project_upcoming_deadlines": {
      const now = new Date();
      const sevenDaysLater = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

      const projects = await db.project.findMany({
        where: {
          status: "IN_PROGRESS",
          endDate: {
            gte: now,
            lte: sevenDaysLater,
          },
        },
        select: {
          id: true,
          title: true,
          endDate: true,
          pm: { select: { name: true } },
          _count: {
            select: { workItems: true },
          },
        },
        orderBy: { endDate: "asc" },
        take: input?.filters?.limit ?? 10,
      });

      const listData = await Promise.all(
        projects.map(async (project) => {
          const completedWorkItems = await db.workItem.count({
            where: { projectId: project.id, isCompleted: true },
          });
          const totalWorkItems = project._count.workItems;
          const daysLeft = project.endDate
            ? Math.ceil(
                (project.endDate.getTime() - Date.now()) / 86400000
              )
            : 0;
          const completionRate =
            totalWorkItems > 0
              ? Math.round((completedWorkItems / totalWorkItems) * 100)
              : 0;

          return {
            label: `${project.title}（${project.pm?.name || "無 PM"}）`,
            value: `剩 ${daysLeft} 天・完成 ${completionRate}%`,
          };
        })
      );

      return listData;
    }

    case "users_by_position": {
      const users = await db.user.findMany({
        where: { positionId: { not: null } },
        select: { 
          positionId: true, 
          position: { 
            select: { name: true } 
          } 
        },
      });
      const grouped: Record<string, number> = {};
      users.forEach(u => {
        const name = u.position?.name || "未指派";
        grouped[name] = (grouped[name] || 0) + 1;
      });
      return {
        chartData: Object.entries(grouped).map(([name, count]) => ({
          label: name,
          value: count,
        })),
      };
    }
    
    case "users_by_role": {
      const users = await db.user.groupBy({
        by: ["role"],
        _count: { id: true },
      });
      return {
        chartData: users.map(u => ({
          label: u.role,
          value: u._count.id,
        })),
      };
    }

    // ===== 專案指標 =====
    case "active_projects":
      return { value: await db.project.count({ where: { status: "IN_PROGRESS" } }) };
      
    case "projects_by_status": {
      const projects = await db.project.groupBy({
        by: ["status"],
        _count: { id: true },
      });
      return {
        chartData: projects.map(p => ({
          label: p.status,
          value: p._count.id,
        })),
      };
    }
      
    case "overdue_projects":
      return {
        value: await db.project.count({
          where: {
            status: "IN_PROGRESS",
            endDate: { lt: new Date() },
          },
        }),
      };
      
    case "projects_by_pm": {
      const projects = await db.project.findMany({
        where: { pmId: { not: null } },
        include: { pm: { select: { name: true } } },
      });
      const grouped: Record<string, number> = {};
      projects.forEach(p => {
        const name = p.pm?.name || "未指派";
        grouped[name] = (grouped[name] || 0) + 1;
      });
      return {
        chartData: Object.entries(grouped).map(([name, count]) => ({
          label: name,
          value: count,
        })),
      };
    }
      
    case "pending_versions":
      return {
        value: await db.workVersion.count({
          where: { reviewStatus: "PENDING" },
        }),
      };

    // ===== 銷售指標 =====
    case "total_quotations":
      return { value: await db.quotation.count() };
      
    case "win_rate": {
      const total = await db.quotation.count();
      const won = await db.quotation.count({ where: { status: "WON" } });
      return {
        value: total > 0 ? Math.round((won / total) * 100) : 0,
        display: `${Math.round((won / total) * 100)}%`,
        details: { won, total },
      };
    }
      
    case "total_quotation_amount": {
      const result = await db.quotation.aggregate({
        _sum: { totalAmount: true },
      });
      return { value: result._sum.totalAmount || 0 };
    }
      
    case "quotations_by_sales": {
      const quotations = await db.quotation.findMany({
        select: {
          salesId: true,
          totalAmount: true,
          sales: {
            select: { name: true },
          },
        },
      });
      
      const grouped: Record<string, { count: number; total: number }> = {};
      quotations.forEach(q => {
        const name = q.sales?.name || "未指派";
        if (!grouped[name]) grouped[name] = { count: 0, total: 0 };
        grouped[name].count++;
        grouped[name].total += Number(q.totalAmount);
      });
      
      return {
        chartData: Object.entries(grouped)
          .map(([label, data]) => ({ label, value: data.count, amount: data.total }))
          .sort((a, b) => b.value - a.value)
          .slice(0, 10),
      };
    }

    // ===== 設備指標 =====
    case "available_equipment":
      return { value: await db.equipment.count({ where: { status: "AVAILABLE" } }) };
      
    case "equipment_by_status": {
      const equipments = await db.equipment.groupBy({
        by: ["status"],
        _count: { id: true },
      });
      return {
        chartData: equipments.map(e => ({
          label: e.status,
          value: e._count.id,
        })),
      };
    }
      
    case "equipment_asset_value": {
      const result = await db.equipment.aggregate({
        _sum: { value: true },
      });
      return { value: result._sum.value || 0 };
    }
      
    case "maintenance_cost": {
      const startOfMonth = new Date();
      startOfMonth.setDate(1);
      startOfMonth.setHours(0, 0, 0, 0);
      const result = await db.maintenanceRecord.aggregate({
        _sum: { cost: true },
        where: { startDate: { gte: startOfMonth } },
      });
      return { value: result._sum.cost || 0 };
    }
      
    case "overdue_equipment_logs": {
      const logs = await db.equipmentLog.findMany({
        where: {
          returnedAt: null,
          dueAt: { lt: new Date() },
        },
        include: {
          equipment: { select: { name: true } },
          borrowedBy: { select: { name: true } },
        },
        take: 10,
        orderBy: { dueAt: 'asc' },
      });
      return {
        list: logs.map(l => ({
          equipmentName: l.equipment.name,
          borrowerName: l.borrowedBy?.name || "未知",
          dueAt: l.dueAt,
          daysOverdue: Math.floor((Date.now() - (l.dueAt?.getTime() || 0)) / 86400000),
        })),
      };
    }

    // ===== 任務指標 =====
    case "staff_todo_completion_rate": {
      const total = await db.staff_TODO.count();
      const completed = await db.staff_TODO.count({ where: { completed: true } });
      return {
        value: total > 0 ? Math.round((completed / total) * 100) : 0,
        display: `${Math.round((completed / total) * 100)}%`,
        details: { completed, total },
      };
    }
      
    case "overdue_todos": {
      const todos = await db.staff_TODO.findMany({
        where: {
          completed: false,
          targetDate: { lt: new Date() },
        },
        include: { staff: { select: { name: true } } },
        take: 20,
      });
      return {
        value: todos.length,
        list: todos.map(t => ({
          title: t.Title,
          staffName: t.staff?.name || "未知",
          targetDate: t.targetDate,
        })),
      };
    }

    // ===== 客戶指標 =====
    case "total_customers":
      return { value: await db.customer.count() };
      
    case "pending_collaboration_requests":
      return { value: await db.collaborationRequest.count({ where: { status: "PENDING" } }) };

    // ============================================================
    // 🔥 新增：營運監控指標查詢
    // ============================================================

   // lib/dashboard/query-engine.ts

case "staff_workload": {
  const staffList = await db.user.findMany({
    where: {
      isActive: true,
    },
    select: {
      id: true,
      name: true,
      email: true,
      image: true,
      role: true,
      isActive: true,
      position: {
        select: { name: true },
      },
      assignedWorks: {
        where: {
          isCompleted: false,
        },
        select: {
          id: true,
          title: true,
          isCompleted: true,
          isConfirmed: true,
          targetDate: true,
          deadline: true,
          project: {
            select: { 
              id: true, 
              title: true, 
              status: true 
            },
          },
          phase: {
            select: { id: true, name: true },
          },
        },
        orderBy: { deadline: 'asc' },
      },
      staffTodos: {
        where: {
          completed: false,
        },
        select: {
          id: true,
          Title: true,
          completed: true,
          targetDate: true,
        },
      },
    },
  });

  return staffList.map((staff: any) => ({
    id: staff.id,
    name: staff.name,
    email: staff.email,
    image: staff.image,
    role: staff.role,
    isActive: staff.isActive,
    position: staff.position?.name || '未設定職位',
    activeTasks: staff.assignedWorks || [],
    todos: staff.staffTodos || [],
    workloadCount: (staff.assignedWorks?.length || 0) + (staff.staffTodos?.length || 0),
    workloadScore: calculateWorkloadScore(
      staff.assignedWorks?.length || 0,
      staff.staffTodos?.length || 0
    ),
  }));
}

    // 2. 全系統對話監控 (CONVERSATION_FEED)
    case "conversation_feed": {
      const dateRange = input?.dateRange;
      const startDate = dateRange?.start ? new Date(dateRange.start) : new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
      const endDate = dateRange?.end ? new Date(dateRange.end) : new Date();

      // 專案對話
      const projectMessages = await db.projectMessage.findMany({
        where: {
          createdAt: { gte: startDate, lte: endDate },
        },
        select: {
          id: true,
          content: true,
          createdAt: true,
          sender: {
            select: { id: true, name: true, email: true, role: true, image: true },
          },
          project: {
            select: { id: true, title: true, code: true },
          },
        },
        orderBy: { createdAt: 'desc' },
        take: 30,
      });

      // 報價對話 (內外部)
      const quoteMessages = await db.quoteMessage.findMany({
        where: {
          createdAt: { gte: startDate, lte: endDate },
        },
        select: {
          id: true,
          content: true,
          createdAt: true,
          visibility: true,
          quotation: {
            select: {
              id: true,
              title: true,
              number: true,
              customer: { select: { id: true, name: true, companyname: true } },
              sales: { select: { id: true, name: true } },
            },
          },
        },
        orderBy: { createdAt: 'desc' },
        take: 30,
      });

      // 版本審核對話
      const versionMessages = await db.versionMessage.findMany({
        where: {
          createdAt: { gte: startDate, lte: endDate },
        },
        select: {
          id: true,
          content: true,
          createdAt: true,
          senderType: true,
          user: {
            select: { id: true, name: true, role: true },
          },
          customer: {
            select: { id: true, name: true, companyname: true },
          },
          version: {
            select: {
              id: true,
              versionName: true,
              versionNumber: true,
              project: { select: { id: true, title: true } },
            },
          },
        },
        orderBy: { createdAt: 'desc' },
        take: 30,
      });

      // 合併所有對話
      const allMessages = [
        ...projectMessages.map((m: any) => ({
          id: m.id,
          content: m.content,
          createdAt: m.createdAt,
          source: 'project',
          sourceName: m.project?.title || '未知專案',
          sourceId: m.project?.id,
          senderName: m.sender?.name || '未知用戶',
          senderRole: m.sender?.role || 'STAFF',
          senderImage: m.sender?.image || null,
          visibility: 'PUBLIC',
        })),
        ...quoteMessages.map((m: any) => ({
          id: m.id,
          content: m.content,
          createdAt: m.createdAt,
          source: 'quotation',
          sourceName: m.quotation?.title || '未知報價',
          sourceId: m.quotation?.id,
          senderName: m.visibility === 'INTERNAL' 
            ? `[內部] ${m.quotation?.sales?.name || 'Admin'}`
            : m.quotation?.customer?.name || '客戶',
          senderRole: m.visibility === 'INTERNAL' ? 'ADMIN' : 'CUSTOMER',
          senderImage: null,
          visibility: m.visibility || 'EXTERNAL',
        })),
        ...versionMessages.map((m: any) => ({
          id: m.id,
          content: m.content,
          createdAt: m.createdAt,
          source: 'version',
          sourceName: m.version?.versionName || '版本審核',
          sourceId: m.version?.id,
          senderName: m.senderType === 'customer' 
            ? m.customer?.name || '客戶'
            : m.user?.name || '員工',
          senderRole: m.senderType === 'customer' ? 'CUSTOMER' : (m.user?.role || 'STAFF'),
          senderImage: null,
          visibility: 'PUBLIC',
        })),
      ];

      // 排序並限制數量
      return allMessages
        .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
        .slice(0, 100);
    }

    // 3. 專案健康看板 (PROJECT_BOARD)
    case "project_health_board": {
      const projects = await db.project.findMany({
        where: {
          isArchived: false,
        },
        select: {
          id: true,
          title: true,
          code: true,
          status: true,
          priority: true,
          startDate: true,
          endDate: true,
          completedAt: true,
          createdAt: true,
          pm: {
            select: { id: true, name: true, email: true, image: true },
          },
          sales: {
            select: { id: true, name: true, email: true },
          },
          customer: {
            select: { id: true, name: true, companyname: true, email: true },
          },
          workItems: {
            select: {
              id: true,
              title: true,
              isCompleted: true,
              isConfirmed: true,
              targetDate: true,
              deadline: true,
              staff: {
                select: { id: true, name: true },
              },
            },
          },
          phases: {
            select: {
              id: true,
              name: true,
              status: true,
              order: true,
              workItems: {
                select: { id: true, isCompleted: true },
              },
            },
            orderBy: { order: 'asc' },
          },
          projectMessages: {
            select: {
              id: true,
              content: true,
              createdAt: true,
              sender: {
                select: { id: true, name: true, role: true },
              },
            },
            orderBy: { createdAt: 'desc' },
            take: 3,
          },
        },
      });

      return projects.map((p: any) => {
        const totalTasks = p.workItems?.length || 0;
        const completedTasks = p.workItems?.filter((w: any) => w.isCompleted).length || 0;
        const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

        return {
          id: p.id,
          title: p.title,
          code: p.code,
          status: p.status,
          priority: p.priority,
          progress,
          healthScore: calculateHealthScore(p),
          delay: calculateDelay(p),
          isOverdue: calculateDelay(p) > 0,
          pm: p.pm,
          sales: p.sales,
          customer: p.customer,
          totalTasks,
          completedTasks,
          pendingTasks: totalTasks - completedTasks,
          phases: p.phases?.map((phase: any) => ({
            id: phase.id,
            name: phase.name,
            status: phase.status,
            taskCount: phase.workItems?.length || 0,
            completedCount: phase.workItems?.filter((w: any) => w.isCompleted).length || 0,
          })) || [],
          recentMessages: p.projectMessages || [],
          risks: identifyRisks(p),
        };
      });
    }

    default:
      throw new Error(`Unknown metric: ${metric.key}`);
  }
}