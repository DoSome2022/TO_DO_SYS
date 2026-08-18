// types/dashboard.ts
import type { MetricDefinition } from './dashboard-metrics';

/** 儀表板 Widget 的佈局資訊（對應 react-grid-layout 的 Layout 介面） */
export interface DashboardWidgetLayout {
  i: string;
  x: number;
  y: number;
  w: number;
  h: number;
  static?: boolean;
}

/** 從資料庫取得的 Widget（含 Prisma 回傳的 layout Json） */
export interface WidgetFromDb {
  id: string;
  dashboardId: number;
  metricKey: string;
  position: number;
  width: number;
  height: number;
  customTitle: string | null;
  filterConfig: unknown;
  chartConfig: unknown;
  isVisible: boolean;
  createdAt: Date;
  updatedAt: Date;
  layout?: DashboardWidgetLayout;
}

/** WidgetCard 與 WidgetGrid 使用的 Widget（已解析 layout） */
export interface WidgetWithLayout {
  id: string;
  metricKey: string;
  layout: DashboardWidgetLayout;
  customTitle?: string | null;
  metricDefinition?: MetricDefinition;
}

/** 儀表板配置（含 Widget 列表） */
export interface DashboardConfig {
  id: string;
  userId: number;
  name: string;
  isDefault: boolean;
  widgets: WidgetWithLayout[];
  createdAt: Date;
  updatedAt: Date;
}

/** 儀表板簡要資訊（用於頁籤列表） */
export interface DashboardBrief {
  id: string;
  name: string;
  isDefault: boolean;
  createdAt: Date;
  updatedAt: Date;
}

/** tRPC saveDashboardConfig 的 input 型別 */
export interface SaveDashboardInput {
  dashboardId?: number;
  name?: string;
  widgets: Array<{
    id?: string;
    metricKey: string;
    position: number;
    width: number;
    height: number;
    customTitle?: string;
    filterConfig?: unknown;
    chartConfig?: unknown;
  }>;
}

// ============================================================
// 🔥 新增：DashboardMetric 型別
// ============================================================

/** 指標顯示類型 */
export type WidgetDisplayType =
  | 'number'
  | 'chart'
  | 'table'
  | 'project_board'
  | 'conversation_feed'
  | 'staff_board'
  | 'equipment_board'
  | 'timeline';

/** 指標類別 */
export type MetricCategory =
  | 'users'
  | 'projects'
  | 'sales'
  | 'equipment'
  | 'tasks'
  | 'customers'
  | 'system'
  | 'operation';

/** Dashboard 指標定義（完整版） */
export interface DashboardMetric {
  key: string;
  label: string;
  description: string;
  category: MetricCategory;
  displayType: WidgetDisplayType;
  icon: string;
  defaultLayout?: { w: number; h: number };
  queryFn?: (db: any, filters?: any) => Promise<any>;
}

/** 每個 Widget 可配置的操作 */
export interface WidgetAction {
  type: 'navigate' | 'modal' | 'api' | 'quick_action';
  label: string;
  action: string;
  params?: Record<string, any>;
}