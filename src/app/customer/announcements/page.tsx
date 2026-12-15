"use client";

import { useState } from "react";
import { trpc } from "../../../../trpc/client";

export default function CustomerAnnouncementsPage() {
  const { data: announcements, isLoading } = trpc.announcement.listPublished.useQuery();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="min-h-dvh bg-black py-16 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-amber-500 tracking-widest text-sm uppercase mb-3">ANNOUNCEMENTS</p>
          <h1 className="text-3xl md:text-4xl font-bold text-yellow-200 mb-4">最新公告</h1>
          <p className="text-neutral-400 leading-relaxed">我們的最新消息與公告，歡迎隨時查閱。</p>
        </div>

        {isLoading ? (
          <div className="text-center text-neutral-400 py-20">載入中...</div>
        ) : !announcements || announcements.length === 0 ? (
          <div className="text-center text-neutral-500 py-20 border border-neutral-800 rounded-2xl">
            目前沒有公告
          </div>
        ) : (
          <div className="space-y-4">
            {announcements.map((a) => {
              const open = expandedId === a.id;
              return (
                <div
                  key={a.id}
                  className="border border-neutral-800 rounded-2xl bg-neutral-900/60 overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedId(open ? null : a.id)}
                    className="w-full flex justify-between items-center gap-4 p-6 text-left"
                  >
                    <div className="min-w-0">
                      <h2 className="text-white font-semibold text-lg break-words">{a.title}</h2>
                      <p className="text-sm text-neutral-500 mt-1">
                        {new Date(a.createdAt).toLocaleString("zh-TW")}
                      </p>
                    </div>
                    <span className="text-amber-400 text-xl shrink-0">{open ? "−" : "+"}</span>
                  </button>
                  {open && (
                    <div className="px-6 pb-6 border-t border-neutral-800 pt-4">
                      <p className="text-neutral-300 whitespace-pre-wrap leading-relaxed">
                        {a.content}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
