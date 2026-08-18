// lib/dashboard/metrics/conversation-metrics.ts
import type { DashboardMetric } from '@/types/dashboard';

// 🔥 定義對話訊息的型別
interface ConversationMessage {
  id: string;
  content: string;
  createdAt: Date;
  source: 'project' | 'quotation' | 'version';
  sourceName: string;
  sourceId: string | undefined;
  senderName: string;
  senderRole: string;
  senderImage: string | null;
  visibility: 'PUBLIC' | 'INTERNAL' | 'EXTERNAL';
}

// 🔥 定義 Prisma 回傳的型別
interface ProjectMessageWithRelations {
  id: string;
  content: string;
  createdAt: Date;
  sender: {
    id: string;
    name: string;
    email: string;
    role: string;
    image: string | null;
  } | null;
  project: {
    id: string;
    title: string;
    code: string;
  } | null;
}

interface QuoteMessageWithRelations {
  id: string;
  content: string;
  createdAt: Date;
  visibility: 'INTERNAL' | 'EXTERNAL' | null;
  quotation: {
    id: string;
    title: string;
    number: string | null;
    customer: { id: string; name: string | null; companyname: string | null } | null;
    sales: { id: string; name: string | null } | null;
  } | null;
}

interface VersionMessageWithRelations {
  id: string;
  content: string;
  createdAt: Date;
  senderType: string;
  user: {
    id: string;
    name: string;
    role: string;
  } | null;
  customer: {
    id: string;
    name: string | null;
    companyname: string | null;
  } | null;
  version: {
    id: string;
    versionName: string | null;
    versionNumber: number;
    project: { id: string; title: string } | null;
  } | null;
}

export const conversationMetrics: DashboardMetric[] = [
  {
    key: 'conversation_feed',
    label: '💬 全系統對話監控',
    description: '所有專案、報價、版本審核的最新對話，Admin 可一覽無遺',
    category: 'operation',
    displayType: 'conversation_feed',
    icon: 'MessageSquare',
    defaultLayout: { w: 6, h: 6 },
    queryFn: async (db, filters) => {
      const dateRange = filters?.dateRange;
      const startDate = dateRange?.start ? new Date(dateRange.start) : new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
      const endDate = dateRange?.end ? new Date(dateRange.end) : new Date();

      // 1. 專案對話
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
        take: 50,
      });

      // 2. 報價對話 (內外部)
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
        take: 50,
      });

      // 3. 版本審核對話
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
        take: 50,
      });

      // 4. 合併所有對話 - 🔥 為 m 參數添加型別
      const allMessages: ConversationMessage[] = [
        ...(projectMessages as ProjectMessageWithRelations[]).map((m: ProjectMessageWithRelations): ConversationMessage => ({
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
        ...(quoteMessages as QuoteMessageWithRelations[]).map((m: QuoteMessageWithRelations): ConversationMessage => ({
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
        ...(versionMessages as VersionMessageWithRelations[]).map((m: VersionMessageWithRelations): ConversationMessage => ({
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
    },
  },
];