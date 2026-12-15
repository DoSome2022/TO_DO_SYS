// server/routers/announcement.ts
import { z } from "zod";
import { adminProcedure, publicProcedure, router } from "../trpc";

export const announcementRouter = router({
  // 客戶端：取得已發布的公告（公開）
  listPublished: publicProcedure.query(async ({ ctx }) => {
    return ctx.db.announcement.findMany({
      where: { isPublished: true },
      orderBy: { createdAt: "desc" },
    });
  }),

  // 客戶端：取得單筆公告
  getById: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      return ctx.db.announcement.findUnique({
        where: { id: input.id },
      });
    }),

  // Admin：取得所有公告（含未發布）
  listAll: adminProcedure.query(async ({ ctx }) => {
    return ctx.db.announcement.findMany({
      orderBy: { createdAt: "desc" },
    });
  }),

  // Admin：建立公告
  create: adminProcedure
    .input(
      z.object({
        title: z.string().min(1, "請填寫標題"),
        content: z.string().min(1, "請填寫內容"),
        isPublished: z.boolean().default(true),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return ctx.db.announcement.create({
        data: {
          title: input.title,
          content: input.content,
          isPublished: input.isPublished,
          createdByName: ctx.session?.user?.name ?? null,
        },
      });
    }),

  // Admin：更新公告
  update: adminProcedure
    .input(
      z.object({
        id: z.string(),
        title: z.string().min(1).optional(),
        content: z.string().min(1).optional(),
        isPublished: z.boolean().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const { id, ...data } = input;
      return ctx.db.announcement.update({
        where: { id },
        data,
      });
    }),

  // Admin：切換發布狀態
  togglePublished: adminProcedure
    .input(z.object({ id: z.string(), isPublished: z.boolean() }))
    .mutation(async ({ ctx, input }) => {
      return ctx.db.announcement.update({
        where: { id: input.id },
        data: { isPublished: input.isPublished },
      });
    }),

  // Admin：刪除公告
  delete: adminProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      return ctx.db.announcement.delete({
        where: { id: input.id },
      });
    }),
});
