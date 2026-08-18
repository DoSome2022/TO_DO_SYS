// lib/dashboard/metrics/project-metrics.ts
import type { DashboardMetric } from '@/types/dashboard';

// ============================================================
// 🔥 型別定義
// ============================================================

// 專案查詢回傳的完整型別
interface ProjectWithRelations {
  id: string;
  title: string;
  code: string | null;
  status: string;
  priority: string;
  startDate: Date | null;
  endDate: Date | null;
  completedAt: Date | null;
  createdAt: Date;
  pm: {
    id: string;
    name: string;
    email: string;
    image: string | null;
  } | null;
  sales: {
    id: string;
    name: string;
    email: string;
  } | null;
  customer: {
    id: string;
    name: string | null;
    companyname: string | null;
    email: string | null;
  } | null;
  workItems: {
    id: string;
    title: string;
    isCompleted: boolean;
    isConfirmed: boolean;
    targetDate: Date | null;
    deadline: Date | null;
    staff: {
      id: string;
      name: string;
    } | null;
  }[];
  phases: {
    id: string;
    name: string;
    status: string;
    order: number;
    workItems: {
      id: string;
      isCompleted: boolean;
    }[];
  }[];
  projectMessages: {
    id: string;
    content: string;
    createdAt: Date;
    sender: {
      id: string;
      name: string;
      role: string;
    } | null;
  }[];
}

// 計算健康度用的專案精簡型別
interface ProjectForHealthScore {
  endDate: Date | null;
  workItems: { isCompleted: boolean }[];
  pm: { id: string } | null;
  sales: { id: string } | null;
}

// 回傳的專案健康資料型別
interface ProjectHealthData {
  id: string;
  title: string;
  code: string | null;
  status: string;
  priority: string;
  progress: number;
  healthScore: number;
  delay: number;
  isOverdue: boolean;
  pm: {
    id: string;
    name: string;
    email: string;
    image: string | null;
  } | null;
  sales: {
    id: string;
    name: string;
    email: string;
  } | null;
  customer: {
    id: string;
    name: string | null;
    companyname: string | null;
    email: string | null;
  } | null;
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  phases: {
    id: string;
    name: string;
    status: string;
    taskCount: number;
    completedCount: number;
  }[];
  recentMessages: {
    id: string;
    content: string;
    createdAt: Date;
    sender: {
      id: string;
      name: string;
      role: string;
    } | null;
  }[];
  risks: string[];
}

// ============================================================
// 🔥 輔助函數（型別安全版本）
// ============================================================

function calculateDelay(project: { endDate: Date | null }): number {
  if (!project.endDate) return 0;
  const end = new Date(project.endDate);
  const now = new Date();
  if (now > end) {
    return Math.ceil((now.getTime() - end.getTime()) / (1000 * 60 * 60 * 24));
  }
  return 0;
}

function calculateHealthScore(project: ProjectForHealthScore): number {
  let score = 100;
  
  // 延遲扣分
  const delay = calculateDelay(project);
  if (delay > 0) score -= Math.min(delay * 5, 30);
  
  // 未完成任務扣分
  const total = project.workItems.length;
  const completed = project.workItems.filter((w) => w.isCompleted).length;
  if (total > 0) {
    const progress = completed / total;
    if (progress < 0.3) score -= 20;
    else if (progress < 0.6) score -= 10;
  }
  
  // 無 PM 扣分
  if (!project.pm) score -= 15;
  
  return Math.max(Math.min(score, 100), 0);
}

function identifyRisks(project: ProjectForHealthScore & { sales: { id: string } | null }): string[] {
  const risks: string[] = [];
  
  // 逾期風險
  if (calculateDelay(project) > 0) {
    risks.push('已逾期');
  }
  
  // 進度落後
  const total = project.workItems.length;
  const completed = project.workItems.filter((w) => w.isCompleted).length;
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
// 🔥 Metric 定義
// ============================================================

export const projectMetrics: DashboardMetric[] = [
  {
    key: 'project_health_board',
    label: '📊 專案健康看板',
    description: '所有進行中專案的進度、健康度、風險與延遲狀況',
    category: 'operation',
    displayType: 'project_board',
    icon: 'Briefcase',
    defaultLayout: { w: 6, h: 8 },
    queryFn: async (db, filters) => {
      const { status, dateRange } = filters || {};

      const projects = (await db.project.findMany({
        where: {
          isArchived: false,
          ...(status && status !== 'ALL' ? { status } : {}),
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
      })) as ProjectWithRelations[];

      // 🔥 使用型別安全的 map
      return projects.map((p: ProjectWithRelations): ProjectHealthData => {
        const totalTasks = p.workItems.length;
        const completedTasks = p.workItems.filter((w) => w.isCompleted).length;
        const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

        // 計算健康度（傳入符合型別的物件）
        const healthProject: ProjectForHealthScore = {
          endDate: p.endDate,
          workItems: p.workItems,
          pm: p.pm,
          sales: p.sales,
        };
        const healthScore = calculateHealthScore(healthProject);
        
        // 計算延遲天數
        const delay = calculateDelay(p);
        
        // 辨識風險
        const risks = identifyRisks({
          ...healthProject,
          sales: p.sales,
        });

        return {
          id: p.id,
          title: p.title,
          code: p.code,
          status: p.status,
          priority: p.priority,
          progress,
          healthScore,
          delay,
          isOverdue: delay > 0,
          pm: p.pm,
          sales: p.sales,
          customer: p.customer,
          totalTasks,
          completedTasks,
          pendingTasks: totalTasks - completedTasks,
          phases: p.phases.map((phase) => ({
            id: phase.id,
            name: phase.name,
            status: phase.status,
            taskCount: phase.workItems.length,
            completedCount: phase.workItems.filter((w) => w.isCompleted).length,
          })),
          recentMessages: p.projectMessages,
          risks,
        };
      });
    },
  },
];