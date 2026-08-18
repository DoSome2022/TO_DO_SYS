// // components/dashboard/admin/widgets/ProjectHealthWidget.tsx
// 'use client';

// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Badge } from '@/components/ui/badge';
// import { Button } from '@/components/ui/button';
// import { Progress } from '@/components/ui/progress';
// import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
// import {
//   Tooltip,
//   TooltipContent,
//   TooltipProvider,
//   TooltipTrigger,
// } from '@/components/ui/tooltip';
// import {
//   AlertTriangle,
//   CheckCircle,
//   Clock,
//   MessageSquare,
//   User,
//   Calendar,
//   TrendingUp,
// } from 'lucide-react';
// import { cn } from '@/lib/utils';

// interface ProjectHealthWidgetProps {
//   data: {
//     id: string;
//     title: string;
//     code: string;
//     status: string;
//     priority: string;
//     progress: number;
//     healthScore: number;
//     delay: number;
//     isOverdue: boolean;
//     pm: { id: string; name: string; image?: string } | null;
//     sales: { id: string; name: string } | null;
//     customer: { id: string; name: string; companyname?: string } | null;
//     totalTasks: number;
//     completedTasks: number;
//     pendingTasks: number;
//     phases: { id: string; name: string; status: string; taskCount: number; completedCount: number }[];
//     recentMessages: { id: string; content: string; createdAt: Date; sender: { name: string; role: string } }[];
//     risks: string[];
//   }[];
//   onAction?: (action: string, projectId: string) => void;
// }

// export function ProjectHealthWidget({ data, onAction }: ProjectHealthWidgetProps) {
//   const getHealthColor = (score: number) => {
//     if (score >= 80) return 'text-green-500';
//     if (score >= 50) return 'text-yellow-500';
//     return 'text-red-500';
//   };

//   const getStatusBadge = (status: string) => {
//     switch (status) {
//       case 'COMPLETED': return { label: '已完成', variant: 'success' };
//       case 'IN_PROGRESS': return { label: '進行中', variant: 'default' };
//       case 'PAUSED': return { label: '暫停', variant: 'warning' };
//       default: return { label: status, variant: 'secondary' };
//     }
//   };

//   const getPriorityBadge = (priority: string) => {
//     switch (priority) {
//       case 'HIGH': return { label: '🔴 高', variant: 'destructive' };
//       case 'MEDIUM': return { label: '🟡 中', variant: 'warning' };
//       case 'LOW': return { label: '🟢 低', variant: 'secondary' };
//       default: return { label: priority, variant: 'outline' };
//     }
//   };

//   return (
//     <Card className="col-span-full">
//       <CardHeader className="pb-2">
//         <CardTitle className="text-lg flex items-center gap-2">
//           <TrendingUp className="w-5 h-5" />
//           專案健康看板
//           <Badge variant="outline" className="ml-2">
//             {data.length} 個專案
//           </Badge>
//         </CardTitle>
//       </CardHeader>
//       <CardContent>
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 max-h-[600px] overflow-y-auto pr-2">
//           {data.map((project) => (
//             <div
//               key={project.id}
//               className="border rounded-lg p-4 hover:shadow-md transition cursor-pointer"
//               onClick={() => onAction?.('view_detail', project.id)}
//             >
//               {/* 標題與狀態 */}
//               <div className="flex items-start justify-between">
//                 <div className="flex-1 min-w-0">
//                   <div className="flex items-center gap-2">
//                     <h4 className="font-semibold truncate">{project.title}</h4>
//                     <Badge variant="outline" className="text-xs">
//                       {project.code}
//                     </Badge>
//                   </div>
//                   <div className="flex items-center gap-2 mt-1">
//                     <Badge {...getStatusBadge(project.status)} />
//                     <Badge {...getPriorityBadge(project.priority)} />
//                     {project.isOverdue && (
//                       <Badge variant="destructive" className="text-xs">
//                         ⚠️ 逾期 {project.delay} 天
//                       </Badge>
//                     )}
//                   </div>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   {/* 健康度分數 */}
//                   <TooltipProvider>
//                     <Tooltip>
//                       <TooltipTrigger asChild>
//                         <div className={cn(
//                           'text-2xl font-bold',
//                           getHealthColor(project.healthScore)
//                         )}>
//                           {project.healthScore}%
//                         </div>
//                       </TooltipTrigger>
//                       <TooltipContent>
//                         <p>專案健康度分數</p>
//                       </TooltipContent>
//                     </Tooltip>
//                   </TooltipProvider>
//                 </div>
//               </div>

//               {/* 進度條 */}
//               <div className="mt-3">
//                 <div className="flex items-center justify-between text-sm">
//                   <span className="text-gray-500">進度</span>
//                   <span className="font-medium">{project.progress}%</span>
//                 </div>
//                 <Progress value={project.progress} className="h-2" />
//               </div>

//               {/* 關鍵人物 */}
//               <div className="mt-3 grid grid-cols-3 gap-2 text-sm">
//                 <div>
//                   <span className="text-gray-500 text-xs">PM</span>
//                   <div className="flex items-center gap-1 mt-0.5">
//                     {project.pm ? (
//                       <>
//                         <Avatar className="w-5 h-5">
//                           <AvatarFallback className="text-xs bg-blue-100 text-blue-600">
//                             {project.pm.name?.charAt(0)}
//                           </AvatarFallback>
//                         </Avatar>
//                         <span className="truncate">{project.pm.name}</span>
//                       </>
//                     ) : (
//                       <span className="text-red-500 text-xs">未指派</span>
//                     )}
//                   </div>
//                 </div>
//                 <div>
//                   <span className="text-gray-500 text-xs">客戶</span>
//                   <div className="mt-0.5 truncate">
//                     {project.customer?.name || project.customer?.companyname || '未指派'}
//                   </div>
//                 </div>
//                 <div>
//                   <span className="text-gray-500 text-xs">任務</span>
//                   <div className="mt-0.5 font-medium">
//                     {project.completedTasks}/{project.totalTasks}
//                   </div>
//                 </div>
//               </div>

//               {/* 風險標記 */}
//               {project.risks.length > 0 && (
//                 <div className="mt-2 flex flex-wrap gap-1">
//                   {project.risks.map((risk, i) => (
//                     <Badge key={i} variant="destructive" className="text-xs">
//                       <AlertTriangle className="w-3 h-3 mr-1" />
//                       {risk}
//                     </Badge>
//                   ))}
//                 </div>
//               )}

//               {/* 最近對話 */}
//               {project.recentMessages.length > 0 && (
//                 <div className="mt-2 p-2 bg-gray-50 rounded text-sm">
//                   <div className="flex items-center gap-1 text-gray-500 text-xs">
//                     <MessageSquare className="w-3 h-3" />
//                     <span>最新對話</span>
//                   </div>
//                   <div className="mt-0.5 text-gray-700 line-clamp-2">
//                     {project.recentMessages[0].content}
//                   </div>
//                   <div className="text-xs text-gray-400 mt-0.5">
//                     — {project.recentMessages[0].sender.name}
//                   </div>
//                 </div>
//               )}

//               {/* 快速操作 */}
//               <div className="mt-3 flex gap-2">
//                 <Button
//                   size="sm"
//                   variant="outline"
//                   onClick={(e) => {
//                     e.stopPropagation();
//                     onAction?.('view_detail', project.id);
//                   }}
//                 >
//                   查看詳情
//                 </Button>
//                 <Button
//                   size="sm"
//                   variant="outline"
//                   onClick={(e) => {
//                     e.stopPropagation();
//                     onAction?.('add_comment', project.id);
//                   }}
//                 >
//                   留言
//                 </Button>
//                 <Button
//                   size="sm"
//                   variant="outline"
//                   onClick={(e) => {
//                     e.stopPropagation();
//                     onAction?.('adjust_deadline', project.id);
//                   }}
//                 >
//                   調整時程
//                 </Button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </CardContent>
//     </Card>
//   );
// }
// src/components/dashboard/admin/widgets/ProjectHealthWidget.tsx
'use client';

import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { 
  AlertTriangle, 
  MessageSquare, 
  ChevronDown, 
  ChevronRight,
  User,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  FileText,
  Users,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProjectHealthWidgetProps {
  data: any[];
  metricConfig?: any;
}

export function ProjectHealthWidget({ data, metricConfig }: ProjectHealthWidgetProps) {
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);

  if (!data || data.length === 0) {
    return <div className="text-center text-gray-400 py-8">暫無專案數據</div>;
  }

  const getHealthColor = (score: number) => {
    if (score >= 80) return 'text-green-500';
    if (score >= 50) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'COMPLETED': return { label: '已完成', variant: 'success' };
      case 'IN_PROGRESS': return { label: '進行中', variant: 'default' };
      case 'PAUSED': return { label: '暫停', variant: 'warning' };
      default: return { label: status, variant: 'secondary' };
    }
  };

  const toggleExpand = (projectId: string) => {
    setExpandedProjectId(expandedProjectId === projectId ? null : projectId);
  };

  return (
    <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
      {data.map((project: any) => {
        const isExpanded = expandedProjectId === project.id;
        
        return (
          <div
            key={project.id}
            className={cn(
              "border rounded-lg p-2 transition",
              isExpanded ? "border-blue-400 shadow-md bg-blue-50/30" : "hover:shadow-md"
            )}
          >
            {/* ===== 專案摘要（總是顯示） ===== */}
            <div 
              className="cursor-pointer"
              onClick={() => toggleExpand(project.id)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1">
                    <h4 className="text-sm font-semibold truncate">{project.title}</h4>
                    <Badge variant="outline" className="text-xs px-1 py-0">
                      {project.code}
                    </Badge>
                    {/* 展開/收合圖示 */}
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    )}
                  </div>
                  <div className="flex items-center gap-1 mt-0.5 flex-wrap">
                    <Badge variant="default" className="text-xs px-1 py-0">
                      {project.status}
                    </Badge>
                    {project.isOverdue && (
                      <Badge variant="destructive" className="text-xs px-1 py-0">
                        ⚠️ 逾期 {project.delay}天
                      </Badge>
                    )}
                    {project.risks?.length > 0 && (
                      <Badge variant="destructive" className="text-xs px-1 py-0">
                        <AlertTriangle className="w-3 h-3 mr-0.5" />
                        有風險
                      </Badge>
                    )}
                  </div>
                </div>
                <div className={cn(
                  'text-lg font-bold flex-shrink-0',
                  getHealthColor(project.healthScore || 0)
                )}>
                  {project.healthScore || 0}%
                </div>
              </div>

              {/* 簡要資訊（摘要模式） */}
              <div className="mt-1 flex items-center justify-between text-xs text-gray-500">
                <span>PM: {project.pm?.name || '未指派'}</span>
                <span>任務: {project.completedTasks || 0}/{project.totalTasks || 0}</span>
                <span>進度: {project.progress || 0}%</span>
              </div>
            </div>

            {/* ===== 展開的詳細內容 ===== */}
            {isExpanded && (
              <div className="mt-3 pt-3 border-t border-blue-200 space-y-3">
                
                {/* 專案基本資訊 */}
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="flex items-center gap-1 text-gray-600">
                    <User className="w-4 h-4" />
                    <span className="font-medium">PM:</span>
                    <span>{project.pm?.name || '未指派'}</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-600">
                    <Users className="w-4 h-4" />
                    <span className="font-medium">Sales:</span>
                    <span>{project.sales?.name || '未指派'}</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span className="font-medium">開始:</span>
                    <span>{project.startDate ? new Date(project.startDate).toLocaleDateString() : '未設定'}</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span className="font-medium">截止:</span>
                    <span>{project.endDate ? new Date(project.endDate).toLocaleDateString() : '未設定'}</span>
                  </div>
                </div>

                {/* 進度條 */}
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500">專案進度</span>
                    <span className="font-medium">{project.progress || 0}%</span>
                  </div>
                  <Progress value={project.progress || 0} className="h-2" />
                </div>

                {/* 階段進度 */}
                {project.phases && project.phases.length > 0 && (
                  <div>
                    <h5 className="text-xs font-medium text-gray-600 mb-1">📌 階段進度</h5>
                    <div className="space-y-1">
                      {project.phases.map((phase: any) => (
                        <div key={phase.id} className="flex items-center justify-between text-xs">
                          <span className="text-gray-700">{phase.name}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-gray-500">
                              {phase.completedCount}/{phase.taskCount}
                            </span>
                            <Badge variant="outline" className="text-xs px-1 py-0">
                              {phase.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 未完成任務列表 */}
                {project.pendingTasks > 0 && (
                  <div>
                    <h5 className="text-xs font-medium text-gray-600 mb-1">📋 待完成工作 ({project.pendingTasks})</h5>
                    <div className="space-y-1 max-h-24 overflow-y-auto">
                      {project.workItems
                        ?.filter((w: any) => !w.isCompleted)
                        .slice(0, 5)
                        .map((task: any) => (
                          <div key={task.id} className="flex items-center justify-between text-xs p-1 bg-gray-50 rounded">
                            <span className="truncate">{task.title}</span>
                            <span className="text-gray-400">
                              {task.staff?.name || '未指派'}
                            </span>
                          </div>
                        ))}
                      {project.workItems?.filter((w: any) => !w.isCompleted).length > 5 && (
                        <div className="text-xs text-gray-400 text-center">
                          ...還有 {project.workItems.filter((w: any) => !w.isCompleted).length - 5} 項
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* 風險列表 */}
                {project.risks && project.risks.length > 0 && (
                  <div>
                    <h5 className="text-xs font-medium text-red-600 mb-1">⚠️ 風險</h5>
                    <div className="flex flex-wrap gap-1">
                      {project.risks.map((risk: string, i: number) => (
                        <Badge key={i} variant="destructive" className="text-xs px-1 py-0">
                          {risk}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {/* 最近對話 */}
                {project.recentMessages && project.recentMessages.length > 0 && (
                  <div>
                    <h5 className="text-xs font-medium text-gray-600 mb-1">💬 最近對話</h5>
                    <div className="space-y-1 max-h-20 overflow-y-auto">
                      {project.recentMessages.slice(0, 3).map((msg: any) => (
                        <div key={msg.id} className="p-1.5 bg-gray-50 rounded text-xs">
                          <div className="flex items-center justify-between">
                            <span className="font-medium">{msg.sender?.name}</span>
                            <span className="text-gray-400 text-xs">
                              {new Date(msg.createdAt).toLocaleString()}
                            </span>
                          </div>
                          <p className="text-gray-700 line-clamp-2">{msg.content}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 操作按鈕 */}
                <div className="flex gap-2 pt-1">
                  <Button 
                    size="sm" 
                    variant="outline"
                    className="text-xs"
                    onClick={() => window.location.href = `/projects/${project.id}`}
                  >
                    <FileText className="w-3 h-3 mr-1" />
                    查看完整專案
                  </Button>
                  {/* <Button 
                    size="sm" 
                    variant="outline"
                    className="text-xs"
                  >
                    <MessageSquare className="w-3 h-3 mr-1" />
                    留言
                  </Button> */}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}