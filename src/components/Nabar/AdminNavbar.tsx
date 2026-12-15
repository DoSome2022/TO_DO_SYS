"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { useState } from "react";

// ===================== 選單分組配置（按模組歸類） =====================
type NavItem = { label: string; href: string };
type NavGroup = {
  groupLabel: string;
  items: NavItem[];
};

const ROLE_NAV_CONFIG: Record<string, NavGroup[]> = {
  ADMIN: [
    {
      groupLabel: "個人中心",
      items: [
        { label: "個人資料", href: "/profile" },
        { label: "管理版儀表板", href: "/dashboard" },
      ],
    },
    {
      groupLabel: "系統管理",
      items: [
        { label: "員工管理", href: "/admin/staff" },
        { label: "職位管理", href: "/admin/positions" },
        { label: "職權管理", href: "/admin/permission" },
        { label: "公司資料", href: "/admin/companies" },
        { label: "公告管理", href: "/admin/announcements" },
      ],
    },
    {
      groupLabel: "業務管理",
      items: [
        { label: "客戶管理", href: "/admin/customer" },
        { label: "服務管理", href: "/admin/services" },
        { label: "項目資料", href: "/admin/projects" },
      ],
    },
    {
      groupLabel: "對話溝通",
      items: [{ label: "對話(SALES)", href: "/admin/sales_chat" }],
    },
    {
      groupLabel: "財務與採購",
      items: [
        { label: "財務管理", href: "/admin/finance" },
        { label: "採購", href: "/sales/purchases" },
      ],
    },
    {
      groupLabel: "資源設備",
      items: [{ label: "設備借用", href: "/equipment" }],
    },
  ],
  SALES: [
    {
      groupLabel: "個人中心",
      items: [
        { label: "個人資料", href: "/profile" },
        { label: "銷售看板", href: "/dashboard" },
      ],
    },
    {
      groupLabel: "客戶與報價",
      items: [
        { label: "客戶列表", href: "/sales/customers" },
        { label: "客戶管理", href: "/admin/customer" },
        { label: "報價管理", href: "/quotations" },
      ],
    },
    {
      groupLabel: "專案管理",
      items: [{ label: "專案檢視", href: "/sales/projects" }],
    },
    {
      groupLabel: "對話溝通",
      items: [
        { label: "對話(ADMIN)", href: "/sales/project_chat" },
        { label: "對話(客人)", href: "/sales/conversations" },
      ],
    },
    {
      groupLabel: "採購",
      items: [{ label: "採購", href: "/sales/purchases" }],
    },
  ],
  PM: [
    {
      groupLabel: "個人中心",
      items: [
        { label: "個人資料", href: "/profile" },
        { label: "專案看板", href: "/dashboard" },
      ],
    },
    {
      groupLabel: "專案管理",
      items: [
        { label: "項目管理", href: "/projects" },
        { label: "記事版", href: "/pm/todos" },
      ],
    },
    {
      groupLabel: "客戶",
      items: [{ label: "客戶管理", href: "/admin/customer" }],
    },
    {
      groupLabel: "資源設備",
      items: [{ label: "設備借用", href: "/equipment" }],
    },
  ],
  STAFF: [
    {
      groupLabel: "個人中心",
      items: [
        { label: "個人資料", href: "/profile" },
        { label: "個人首頁", href: "/dashboard" },
      ],
    },
    {
      groupLabel: "工作管理",
      items: [
        { label: "我的任務", href: "/dashboard/mytasks" },
        { label: "工作版本", href: "/dashboard/workversions" },
        { label: "記事版", href: "/staff/todos" },
      ],
    },
    {
      groupLabel: "客戶",
      items: [{ label: "客戶管理", href: "/admin/customer" }],
    },
    {
      groupLabel: "資源設備",
      items: [{ label: "設備借用", href: "/equipment" }],
    },
  ],
};
const DEFAULT_NAV: NavGroup[] = [
  { groupLabel: "首頁", items: [{ label: "管理版", href: "/dashboard" }] },
];

export function AdminNavbar() {
  const pathname = usePathname();
  const { data: session, status } = useSession();
  // 儲存當前展開的下拉群組key
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  const userRole = (session?.user?.role || "STAFF").toUpperCase();
  const currentNavGroups = ROLE_NAV_CONFIG[userRole] || DEFAULT_NAV;

  const toggleGroup = (groupLabel: string) => {
    setOpenGroup(openGroup === groupLabel ? null : groupLabel);
  };

  if (status === "loading") {
    return <div className="h-16 bg-zinc-900 border-b border-zinc-800 shadow-sm animate-pulse" />;
  }

  // 判斷路由是否屬於該群組內任一子頁面（用於高亮群組標題）
  const isGroupActive = (items: NavItem[]) =>
    items.some((item) => pathname === item.href || pathname.startsWith(`${item.href}/`));

  return (
    <nav className="bg-zinc-900 border-b border-zinc-800 shadow-sm">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/dashboard" className="flex-shrink-0 flex items-center gap-2">
              <div className="w-8 h-8 bg-amber-600 rounded-lg flex items-center justify-center text-white font-bold">
                A
              </div>
              <span className="text-xl font-bold text-white">Staff System</span>
              <span className="ml-2 text-xs px-2 py-0.5 bg-zinc-800 text-amber-500 rounded border border-zinc-700">
                {userRole}
              </span>
            </Link>
          </div>

          {/* 電腦版：分組下拉選單 */}
          <div className="hidden sm:flex items-center gap-1 relative">
            {currentNavGroups.map((group) => (
              <div key={group.groupLabel} className="relative group">
                <button
                  onClick={() => toggleGroup(group.groupLabel)}
                  className={`inline-flex items-center px-3 pt-1 border-b-2 text-sm font-medium transition-colors ${
                    isGroupActive(group.items)
                      ? "border-amber-500 text-amber-500"
                      : "border-transparent text-zinc-400 hover:text-zinc-200 hover:border-zinc-600"
                  }`}
                >
                  {group.groupLabel}
                  <svg
                    className={`ml-1 w-4 h-4 transition-transform ${openGroup === group.groupLabel ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {/* 下拉子選單 */}
                {openGroup === group.groupLabel && (
                  <div className="absolute z-50 top-full left-0 mt-1 min-w-[160px] bg-zinc-800 border border-zinc-700 rounded-lg py-2 shadow-xl">
                    {group.items.map((item) => {
                      const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpenGroup(null)}
                          className={`block px-4 py-2 text-sm transition-colors ${
                            isActive
                              ? "bg-amber-600/20 text-amber-400"
                              : "text-zinc-300 hover:bg-zinc-700 hover:text-white"
                          }`}
                        >
                          {item.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* 右側：使用者資訊 + 登出 */}
          <div className="flex items-center gap-4">
            <span className="text-sm text-zinc-400 hidden md:block">嗨，{session?.user?.name || "員工"}</span>
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="text-sm font-medium text-zinc-400 hover:text-white transition bg-zinc-800 px-3 py-1.5 rounded"
            >
              登出
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}