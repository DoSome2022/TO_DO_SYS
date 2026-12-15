// server/routers/calendar.ts
import { z } from "zod";
import { protectedProcedure, router } from "../trpc";

export const calendarRouter = router({
  getEvents: protectedProcedure
    .input(
      z.object({
        year: z.number().int(),
        month: z.number().int().min(1).max(12),
      })
    )
    .query(async ({ ctx, input }) => {
      const userId = ctx.session.user.id;
      const user = await ctx.db.user.findUnique({
        where: { id: userId },
        include: { position: true },
      });

      const isAdmin =
        user?.role === "ADMIN" ||
        user?.role === "SUPER_ADMIN" ||
        user?.position?.name?.toLowerCase().includes("admin");

      const monthStart = new Date(input.year, input.month - 1, 1);
      const monthEnd = new Date(input.year, input.month, 0, 23, 59, 59, 999);

      // ───────── ① 抓專案（依角色） ─────────
      const projectWhere: any = {
        startDate: { lte: monthEnd },
        endDate: { gte: monthStart },
      };

      if (!isAdmin) {
        // 🔥 修正：加入管道 D — 員工只要有被分配 WorkItem 也算！
        projectWhere.OR = [
          { salesId: userId },
          { pmId: userId },
          { members: { some: { userId } } },
          { workItems: { some: { staffId: userId } } }, // ← ✨ 關鍵！
        ];
      }

      const projects = await ctx.db.project.findMany({
        where: projectWhere,
        select: {
          id: true,
          title: true,
          code: true,
          startDate: true,
          endDate: true,
          status: true,
          priority: true,
          salesId: true,
          pmId: true,
          sales: { select: { id: true, name: true } },
          pm: { select: { id: true, name: true } },
          members: {
            where: { userId },
            select: { role: true },
          },
          _count: {
            select: { workItems: true },
          },
        },
      });

      // ───────── ② 抓 WorkItem ─────────
      // 🔥 修正：Admin 也要查 WorkItem，不限員工！
      const workItems = await ctx.db.workItem.findMany({
        where: {
          // Admin 看全部，非 Admin 只看自己的
          ...(isAdmin ? {} : { staffId: userId }),
          OR: [
            { targetDate: { gte: monthStart, lte: monthEnd } },
            { deadline: { gte: monthStart, lte: monthEnd } },
          ],
        },
        select: {
          id: true,
          title: true,
          targetDate: true,
          deadline: true,
          isCompleted: true,
          isConfirmed: true,
          projectId: true,
          project: { select: { id: true, title: true, code: true } },
        },
      });

      // ───────── ③ 組裝回傳 ─────────
      return {
        projects: projects.map((p) => ({
          id: p.id,
          title: p.title,
          code: p.code,
          startDate: p.startDate,
          endDate: p.endDate,
          status: p.status,
          priority: p.priority,
          myRole: isAdmin
            ? "ADMIN"
            : p.salesId === userId
            ? "SALES"
            : p.pmId === userId
            ? "PM"
            : p.members[0]?.role ?? "STAFF",
          salesName: p.sales?.name ?? null,
          pmName: p.pm?.name ?? null,
        })),
        workItems: workItems.map((w) => ({
          id: w.id,
          title: w.title,
          targetDate: w.targetDate,
          deadline: w.deadline,
          isCompleted: w.isCompleted,
          isConfirmed: w.isConfirmed,
          projectTitle: w.project?.title ?? "",
          projectCode: w.project?.code ?? "",
        })),
      };
    }),
});
