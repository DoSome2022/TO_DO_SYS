// // components/dashboard/admin/widgets/ConversationFeedWidget.tsx
// 'use client';

// import { formatDistanceToNow } from 'date-fns';
// import { zhCN } from 'date-fns/locale';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
// import { Badge } from '@/components/ui/badge';
// import { MessageSquare, Filter, ExternalLink } from 'lucide-react';
// import { useState } from 'react';
// import { Button } from '@/components/ui/button';
// import { cn } from '@/lib/utils';

// interface ConversationFeedWidgetProps {
//   data: {
//     id: string;
//     content: string;
//     createdAt: Date;
//     source: 'project' | 'quotation' | 'version';
//     sourceName: string;
//     sourceId: string;
//     senderName: string;
//     senderRole: string;
//     senderImage: string | null;
//     visibility: 'INTERNAL' | 'EXTERNAL' | 'PUBLIC';
//   }[];
//   onAction?: (action: string, data: any) => void;
// }

// export function ConversationFeedWidget({ data, onAction }: ConversationFeedWidgetProps) {
//   const [filter, setFilter] = useState<'all' | 'project' | 'quotation' | 'version'>('all');

//   const filteredData = filter === 'all' 
//     ? data 
//     : data.filter(item => item.source === filter);

//   const getSourceBadge = (source: string) => {
//     switch (source) {
//       case 'project': return { label: '專案', color: 'bg-blue-100 text-blue-700' };
//       case 'quotation': return { label: '報價', color: 'bg-purple-100 text-purple-700' };
//       case 'version': return { label: '版本審核', color: 'bg-green-100 text-green-700' };
//       default: return { label: '未知', color: 'bg-gray-100 text-gray-700' };
//     }
//   };

//   return (
//     <Card className="col-span-full">
//       <CardHeader className="pb-2">
//         <div className="flex items-center justify-between">
//           <CardTitle className="text-lg flex items-center gap-2">
//             <MessageSquare className="w-5 h-5" />
//             全系統對話監控
//             <Badge variant="outline" className="ml-2">
//               {data.length} 則對話
//             </Badge>
//           </CardTitle>
          
//           {/* 過濾按鈕 */}
//           <div className="flex gap-1">
//             {(['all', 'project', 'quotation', 'version'] as const).map((key) => (
//               <Button
//                 key={key}
//                 size="sm"
//                 variant={filter === key ? 'default' : 'outline'}
//                 onClick={() => setFilter(key)}
//                 className="text-xs"
//               >
//                 {key === 'all' ? '全部' : 
//                  key === 'project' ? '專案' :
//                  key === 'quotation' ? '報價' : '版本審核'}
//               </Button>
//             ))}
//           </div>
//         </div>
//       </CardHeader>
//       <CardContent>
//         <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
//           {filteredData.length === 0 ? (
//             <div className="text-center text-gray-500 py-8">
//               暫無對話記錄
//             </div>
//           ) : (
//             filteredData.map((msg) => {
//               const sourceBadge = getSourceBadge(msg.source);
//               return (
//                 <div
//                   key={msg.id}
//                   className="flex gap-3 p-3 hover:bg-gray-50 rounded-lg border border-transparent hover:border-gray-200 transition cursor-pointer"
//                   onClick={() => onAction?.('view_conversation', msg)}
//                 >
//                   {/* 發送者頭像 */}
//                   <Avatar className="w-10 h-10">
//                     <AvatarImage src={msg.senderImage || ''} />
//                     <AvatarFallback className={cn(
//                       'text-white',
//                       msg.senderRole === 'ADMIN' ? 'bg-red-500' :
//                       msg.senderRole === 'CUSTOMER' ? 'bg-green-500' :
//                       'bg-blue-500'
//                     )}>
//                       {msg.senderName?.charAt(0).toUpperCase()}
//                     </AvatarFallback>
//                   </Avatar>

//                   <div className="flex-1 min-w-0">
//                     {/* 發送者資訊 */}
//                     <div className="flex items-center gap-2 flex-wrap">
//                       <span className="font-medium text-sm">{msg.senderName}</span>
//                       <Badge variant="outline" className="text-xs">
//                         {msg.senderRole}
//                       </Badge>
//                       <Badge className={cn('text-xs', sourceBadge.color)}>
//                         {sourceBadge.label}
//                       </Badge>
//                       {msg.visibility === 'INTERNAL' && (
//                         <Badge variant="secondary" className="text-xs bg-yellow-100 text-yellow-700">
//                           🔒 內部
//                         </Badge>
//                       )}
//                       <span className="text-xs text-gray-400 ml-auto">
//                         {formatDistanceToNow(msg.createdAt, { 
//                           locale: zhCN, 
//                           addSuffix: true 
//                         })}
//                       </span>
//                     </div>

//                     {/* 對話內容 */}
//                     <p className="text-sm text-gray-700 mt-1 line-clamp-2">
//                       {msg.content}
//                     </p>

//                     {/* 來源連結 */}
//                     <div className="flex items-center gap-1 mt-1">
//                       <span className="text-xs text-gray-400">
//                         來源：{msg.sourceName}
//                       </span>
//                       <ExternalLink className="w-3 h-3 text-gray-400" />
//                     </div>
//                   </div>
//                 </div>
//               );
//             })
//           )}
//         </div>
//       </CardContent>
//     </Card>
//   );
// }
// src/components/dashboard/admin/widgets/ConversationFeedWidget.tsx
'use client';

import { useState } from 'react';
import { formatDistanceToNow, format } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  ExternalLink, 
  ChevronDown, 
  ChevronRight,
  MessageSquare,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface ConversationFeedWidgetProps {
  data: any[];
  metricConfig?: any;
}

export function ConversationFeedWidget({ data, metricConfig }: ConversationFeedWidgetProps) {
  const [expandedMessageId, setExpandedMessageId] = useState<string | null>(null);
  const [selectedSource, setSelectedSource] = useState<'all' | 'project' | 'quotation' | 'version'>('all');

  if (!data || data.length === 0) {
    return <div className="text-center text-gray-400 py-8">暫無對話記錄</div>;
  }

  const getSourceBadge = (source: string) => {
    switch (source) {
      case 'project': return { label: '專案', color: 'bg-blue-100 text-blue-700' };
      case 'quotation': return { label: '報價', color: 'bg-purple-100 text-purple-700' };
      case 'version': return { label: '版本審核', color: 'bg-green-100 text-green-700' };
      default: return { label: source || '未知', color: 'bg-gray-100 text-gray-700' };
    }
  };

  const toggleExpand = (messageId: string) => {
    setExpandedMessageId(expandedMessageId === messageId ? null : messageId);
  };

  const filteredData = selectedSource === 'all' 
    ? data 
    : data.filter(item => item.source === selectedSource);

  return (
    <div>
      {/* 過濾器 */}
      <div className="flex gap-1 mb-2 flex-wrap">
        <Badge
          variant={selectedSource === 'all' ? 'default' : 'outline'}
          className="cursor-pointer text-xs"
          onClick={() => setSelectedSource('all')}
        >
          全部
        </Badge>
        <Badge
          variant={selectedSource === 'project' ? 'default' : 'outline'}
          className="cursor-pointer text-xs"
          onClick={() => setSelectedSource('project')}
        >
          📋 專案
        </Badge>
        <Badge
          variant={selectedSource === 'quotation' ? 'default' : 'outline'}
          className="cursor-pointer text-xs"
          onClick={() => setSelectedSource('quotation')}
        >
          📄 報價
        </Badge>
        <Badge
          variant={selectedSource === 'version' ? 'default' : 'outline'}
          className="cursor-pointer text-xs"
          onClick={() => setSelectedSource('version')}
        >
          🔄 版本審核
        </Badge>
      </div>

      {/* 對話列表 */}
      <div className="space-y-2 max-h-[450px] overflow-y-auto pr-1">
        {filteredData.slice(0, 50).map((msg: any) => {
          const sourceBadge = getSourceBadge(msg.source);
          const isExpanded = expandedMessageId === msg.id;
          
          return (
            <div
              key={msg.id}
              className={cn(
                "border rounded-lg p-2 transition",
                isExpanded ? "border-blue-400 shadow-md bg-blue-50/30" : "hover:bg-gray-50"
              )}
            >
              {/* ===== 對話摘要 ===== */}
              <div 
                className="flex gap-2 cursor-pointer"
                onClick={() => toggleExpand(msg.id)}
              >
                <Avatar className="w-8 h-8 flex-shrink-0">
                  <AvatarFallback className={cn(
                    'text-white text-xs',
                    msg.senderRole === 'ADMIN' ? 'bg-red-500' :
                    msg.senderRole === 'CUSTOMER' ? 'bg-green-500' :
                    'bg-blue-500'
                  )}>
                    {msg.senderName?.charAt(0).toUpperCase() || '?'}
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1 flex-wrap">
                    <span className="text-xs font-medium">{msg.senderName}</span>
                    <Badge variant="outline" className="text-xs px-1 py-0">
                      {msg.senderRole}
                    </Badge>
                    <Badge className={cn('text-xs px-1 py-0', sourceBadge.color)}>
                      {sourceBadge.label}
                    </Badge>
                    {msg.visibility === 'INTERNAL' && (
                      <Badge variant="secondary" className="text-xs px-1 py-0 bg-yellow-100 text-yellow-700">
                        🔒 內部
                      </Badge>
                    )}
                    <span className="text-xs text-gray-400 ml-auto flex-shrink-0">
                      {formatDistanceToNow(new Date(msg.createdAt), { 
                        locale: zhCN, 
                        addSuffix: true 
                      })}
                    </span>
                    {isExpanded ? (
                      <ChevronDown className="w-3 h-3 text-gray-400 flex-shrink-0" />
                    ) : (
                      <ChevronRight className="w-3 h-3 text-gray-400 flex-shrink-0" />
                    )}
                  </div>
                  <p className={cn(
                    "text-sm text-gray-700 mt-0.5",
                    isExpanded ? "" : "line-clamp-2"
                  )}>
                    {msg.content}
                  </p>
                  <div className="text-xs text-gray-400 truncate">
                    來源：{msg.sourceName}
                  </div>
                </div>
              </div>

              {/* ===== 展開的詳細內容 ===== */}
              {isExpanded && (
                <div className="mt-3 pt-3 border-t border-blue-200 space-y-2">
                  {/* 完整對話內容 */}
                  <div className="p-2 bg-white rounded border">
                    <p className="text-sm text-gray-800 whitespace-pre-wrap">
                      {msg.content}
                    </p>
                  </div>

                  {/* 訊息詳細資訊 */}
                  <div className="grid grid-cols-2 gap-1 text-xs text-gray-500">
                    <div>
                      <span className="font-medium">發送者:</span> {msg.senderName}
                    </div>
                    <div>
                      <span className="font-medium">角色:</span> {msg.senderRole}
                    </div>
                    <div>
                      <span className="font-medium">來源:</span> {msg.sourceName}
                    </div>
                    <div>
                      <span className="font-medium">時間:</span> {format(new Date(msg.createdAt), 'yyyy-MM-dd HH:mm:ss')}
                    </div>
                    {msg.sourceId && (
                      <div className="col-span-2">
                        <span className="font-medium">來源 ID:</span> {msg.sourceId}
                      </div>
                    )}
                  </div>

                  {/* 操作按鈕 */}
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant="outline"
                      className="text-xs"
                      onClick={() => {
                        const path = msg.source === 'project' ? '/project' :
                                    msg.source === 'quotation' ? '/quotation' : '/version';
                        window.location.href = `${path}/${msg.sourceId}`;
                      }}
                    >
                      <ExternalLink className="w-3 h-3 mr-1" />
                      前往查看
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      className="text-xs"
                    >
                      <MessageSquare className="w-3 h-3 mr-1" />
                      回覆
                    </Button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}