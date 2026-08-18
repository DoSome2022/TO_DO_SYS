// lib/dashboard/metrics/staff-metrics.ts
import type { DashboardMetric } from '@/types/dashboard';

// 🔥 定義 staff 的型別
interface StaffWithWorks {
  id: string;
  name: string;
  email: string;
  image: string | null;
  role: string;
  position: { name: string } | null;
  assignedWorks: {
    id: string;
    title: string;
    isCompleted: boolean;
    isConfirmed: boolean;
    targetDate: Date | null;
    deadline: Date | null;
    project: { id: string; title: string; status: string } | null;
    phase: { id: string; name: string } | null;
  }[];
  staffTodos: {
    id: string;
    Title: string | null;
    targetDate: Date | null;
  }[];
}

export const staffMetrics: DashboardMetric[] = [
  {
    key: 'staff_workload',
    label: '👥 員工工作量監控',
    description: '所有員工當前被指派的工作項目與完成狀態，可點擊查看詳細',
    category: 'operation',
    displayType: 'staff_board',
    icon: 'Users',
    defaultLayout: { w: 4, h: 6 },
    queryFn: async (db, filters) => {
      const { userId, dateRange } = filters || {};

      const staffList = await db.user.findMany({
        where: {
          isActive: true,
          ...(userId ? { id: userId } : {}),
        },
        select: {
          id: true,
          name: true,
          email: true,
          image: true,
          role: true,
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
                select: { id: true, title: true, status: true },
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
              targetDate: true,
            },
          },
        },
      });

      // 🔥 為 staff 參數添加型別
      return (staffList as StaffWithWorks[]).map((staff: StaffWithWorks) => ({
        id: staff.id,
        name: staff.name,
        email: staff.email,
        image: staff.image,
        role: staff.role,
        position: staff.position?.name || '未設定職位',
        activeTasks: staff.assignedWorks,
        todos: staff.staffTodos,
        workloadCount: staff.assignedWorks.length + staff.staffTodos.length,
        workloadScore: calculateWorkloadScore(
          staff.assignedWorks.length,
          staff.staffTodos.length
        ),
      }));
    },
  },
];

function calculateWorkloadScore(taskCount: number, todoCount: number): number {
  const total = taskCount + todoCount;
  if (total === 0) return 0;
  if (total <= 3) return 30;
  if (total <= 5) return 60;
  return 90;
}