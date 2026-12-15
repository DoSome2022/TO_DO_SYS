"use client";

import { useState, FormEvent } from "react";
import { trpc } from "../../../../trpc/client";

export default function AdminAnnouncementsPage() {
  const utils = trpc.useUtils();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isPublished, setIsPublished] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);

  const { data: announcements, isLoading } = trpc.announcement.listAll.useQuery();

  const createMutation = trpc.announcement.create.useMutation({
    onSuccess: () => {
      utils.announcement.listAll.invalidate();
      resetForm();
    },
  });

  const updateMutation = trpc.announcement.update.useMutation({
    onSuccess: () => {
      utils.announcement.listAll.invalidate();
      resetForm();
    },
  });

  const deleteMutation = trpc.announcement.delete.useMutation({
    onSuccess: () => utils.announcement.listAll.invalidate(),
  });

  const toggleMutation = trpc.announcement.togglePublished.useMutation({
    onSuccess: () => utils.announcement.listAll.invalidate(),
  });

  function resetForm() {
    setTitle("");
    setContent("");
    setIsPublished(true);
    setEditingId(null);
  }

  function startEdit(a: { id: string; title: string; content: string; isPublished: boolean }) {
    setEditingId(a.id);
    setTitle(a.title);
    setContent(a.content);
    setIsPublished(a.isPublished);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    if (editingId) {
      updateMutation.mutate({ id: editingId, title, content, isPublished });
    } else {
      createMutation.mutate({ title, content, isPublished });
    }
  }

  return (
    <div className="p-6 space-y-8">
      <div>
        <h1 className="text-2xl font-bold mb-2">公告管理</h1>
        <p className="text-sm text-gray-500 mb-6">
          發佈公告給客戶查看，客戶可在前台「查看公告」頁面看到已發布的內容。
        </p>

        {/* 新增 / 編輯表單 */}
        <div className="p-4 border rounded-lg bg-gray-50 dark:bg-zinc-900 mb-8">
          <h2 className="font-semibold mb-4">{editingId ? "編輯公告" : "新增公告"}</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">標題</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="公告標題"
                required
                className="w-full rounded-md border border-gray-300 dark:border-zinc-700 p-2 bg-white dark:bg-zinc-800"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">內容</label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="公告內容"
                required
                className="w-full rounded-md border border-gray-300 dark:border-zinc-700 p-2 bg-white dark:bg-zinc-800 min-h-[140px]"
              />
            </div>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={isPublished}
                onChange={(e) => setIsPublished(e.target.checked)}
              />
              <span className="text-sm">立即發布</span>
            </label>
            <div className="flex gap-2">
              <button
                type="submit"
                disabled={createMutation.isPending || updateMutation.isPending}
                className="px-4 py-2 bg-amber-600 text-white rounded hover:bg-amber-500 disabled:opacity-50"
              >
                {editingId ? "儲存修改" : "發佈公告"}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2 bg-gray-200 dark:bg-zinc-700 rounded"
                >
                  取消編輯
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* 公告列表 */}
      <div className="border rounded-lg p-4">
        <h2 className="font-semibold mb-4">公告列表</h2>
        {isLoading ? (
          <div className="text-gray-500 py-8 text-center">載入中...</div>
        ) : !announcements || announcements.length === 0 ? (
          <div className="text-gray-500 py-8 text-center">尚無公告</div>
        ) : (
          <div className="space-y-3">
            {announcements.map((a) => (
              <div key={a.id} className="border rounded-lg p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-medium break-words">{a.title}</h3>
                      <span
                        className={`text-xs px-2 py-0.5 rounded shrink-0 ${
                          a.isPublished
                            ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300"
                            : "bg-gray-200 text-gray-600 dark:bg-zinc-700 dark:text-zinc-300"
                        }`}
                      >
                        {a.isPublished ? "已發布" : "未發布"}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {a.createdByName ? `${a.createdByName} · ` : ""}
                      {new Date(a.createdAt).toLocaleString("zh-TW")}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mt-2 whitespace-pre-wrap line-clamp-2">
                      {a.content}
                    </p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button
                      onClick={() => toggleMutation.mutate({ id: a.id, isPublished: !a.isPublished })}
                      className="text-xs px-3 py-1 rounded border border-gray-300 dark:border-zinc-700 hover:bg-gray-100 dark:hover:bg-zinc-800"
                    >
                      {a.isPublished ? "下架" : "發布"}
                    </button>
                    <button
                      onClick={() => startEdit(a)}
                      className="text-xs px-3 py-1 rounded border border-gray-300 dark:border-zinc-700 hover:bg-gray-100 dark:hover:bg-zinc-800"
                    >
                      編輯
                    </button>
                    <button
                      onClick={() => {
                        if (confirm("確定要刪除這則公告嗎？")) deleteMutation.mutate({ id: a.id });
                      }}
                      className="text-xs px-3 py-1 rounded border border-red-300 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                    >
                      刪除
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
