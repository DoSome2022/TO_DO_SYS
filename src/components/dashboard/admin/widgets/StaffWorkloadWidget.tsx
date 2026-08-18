// // components/dashboard/admin/widgets/StaffWorkloadWidget.tsx
// 'use client';

// import { useState } from 'react';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
// import { Badge } from '@/components/ui/badge';
// import { Progress } from '@/components/ui/progress';
// import { Button } from '@/components/ui/button';
// import { 
//   User, 
//   CheckCircle, 
//   Clock, 
//   AlertCircle,
//   ChevronDown,
//   ChevronRight,
// } from 'lucide-react';
// import { cn } from '@/lib/utils';

// interface StaffWorkloadWidgetProps {
//   data: {
//     id: string;
//     name: string;
//     email: string;
//     image: string | null;
//     role: string;
//     position: string;
//     workloadScore: number;
//     workloadCount: number;
//     activeTasks: any[];
//     todos: any[];
//   }[];
//   onAction?: (action: string, staffId: string) => void;
// }

// export function StaffWorkloadWidget({ data, onAction }: StaffWorkloadWidgetProps) {
//   const [expandedStaff, setExpandedStaff] = useState<string | null>(null);

//   const getScoreColor = (score: number) => {
//     if (score < 30) return 'text-green-500';
//     if (score < 60) return 'text-yellow-500';
//     return 'text-red-500';
//   };

//   const getScoreLabel = (score: number) => {
//     if (score < 30) return '空閒';
//     if (score < 60) return '適中';
//     return '忙碌';
//   };

//   return (
//     <Card className="col-span-full">
//       <CardHeader className="pb-2">
//         <CardTitle className="text-lg flex items-center gap-2">
//           <User className="w-5 h-5" />
//           員工工作量監控
//           <Badge variant="outline" className="ml-2">
//             {data.length} 位員工
//           </Badge>
//         </CardTitle>
//       </CardHeader>
//       <CardContent>
//         <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
//           {data.map((staff) => (
//             <div
//               key={staff.id}
//               className="border rounded-lg p-3 hover:bg-gray-50 transition"
//             >
//               {/* 員工基本資訊 */}
//               <div className="flex items-center justify-between">
//                 <div className="flex items-center gap-3">
//                   <Avatar className="w-10 h-10">
//                     <AvatarImage src={staff.image || ''} />
//                     <AvatarFallback className="bg-blue-100 text-blue-600">
//                       {staff.name?.charAt(0).toUpperCase()}
//                     </AvatarFallback>
//                   </Avatar>
//                   <div>
//                     <div className="font-medium">{staff.name}</div>
//                     <div className="text-sm text-gray-500">
//                       {staff.position} • {staff.role}
//                     </div>
//                   </div>
//                 </div>
                
//                 {/* 工作量指標 */}
//                 <div className="flex items-center gap-4">
//                   <div className="text-right">
//                     <div className="text-sm font-medium">
//                       {staff.workloadCount} 項工作
//                     </div>
//                     <div className={cn('text-xs', getScoreColor(staff.workloadScore))}>
//                       {getScoreLabel(staff.workloadScore)}
//                     </div>
//                   </div>
//                   <div className="w-20">
//                     <Progress 
//                       value={staff.workloadScore} 
//                       className="h-2"
//                     />
//                   </div>
//                   <Button
//                     variant="ghost"
//                     size="sm"
//                     onClick={() => setExpandedStaff(
//                       expandedStaff === staff.id ? null : staff.id
//                     )}
//                   >
//                     {expandedStaff === staff.id ? (
//                       <ChevronDown className="w-4 h-4" />
//                     ) : (
//                       <ChevronRight className="w-4 h-4" />
//                     )}
//                   </Button>
//                 </div>
//               </div>

//               {/* 展開的工作列表 */}
//               {expandedStaff === staff.id && (
//                 <div className="mt-3 pl-2 space-y-2 border-t pt-3">
//                   {/* 專案任務 */}
//                   {staff.activeTasks.length > 0 && (
//                     <div>
//                       <div className="text-xs font-medium text-gray-500 mb-1">
//                         📋 專案任務 ({staff.activeTasks.length})
//                       </div>
//                       <div className="space-y-1">
//                         {staff.activeTasks.map((task: any) => (
//                           <div
//                             key={task.id}
//                             className="flex items-center justify-between text-sm p-2 bg-gray-50 rounded"
//                           >
//                             <div className="flex items-center gap-2">
//                               {task.isCompleted ? (
//                                 <CheckCircle className="w-4 h-4 text-green-500" />
//                               ) : (
//                                 <Clock className="w-4 h-4 text-yellow-500" />
//                               )}
//                               <span>{task.title}</span>
//                               <Badge variant="outline" className="text-xs">
//                                 {task.project?.title || '無專案'}
//                               </Badge>
//                             </div>
//                             {task.deadline && (
//                               <span className="text-xs text-gray-400">
//                                 ｜截止: {new Date(task.deadline).toLocaleDateString()}
//                               </span>
//                             )}
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   )}

//                   {/* 個人待辦 */}
//                   {staff.todos.length > 0 && (
//                     <div>
//                       <div className="text-xs font-medium text-gray-500 mb-1">
//                         ✅ 個人待辦 ({staff.todos.length})
//                       </div>
//                       <div className="space-y-1">
//                         {staff.todos.map((todo: any) => (
//                           <div
//                             key={todo.id}
//                             className="flex items-center gap-2 text-sm p-2 bg-gray-50 rounded"
//                           >
//                             {todo.completed ? (
//                               <CheckCircle className="w-4 h-4 text-green-500" />
//                             ) : (
//                               <AlertCircle className="w-4 h-4 text-yellow-500" />
//                             )}
//                             <span>{todo.Title}</span>
//                             {todo.targetDate && (
//                               <span className="text-xs text-gray-400 ml-auto">
//                                 📅 {new Date(todo.targetDate).toLocaleDateString()}
//                               </span>
//                             )}
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   )}

//                   {/* 快速操作 */}
//                   <div className="flex gap-2 pt-2">
//                     <Button
//                       size="sm"
//                       variant="outline"
//                       onClick={() => onAction?.('view_detail', staff.id)}
//                     >
//                       查看完整工作
//                     </Button>
//                     <Button
//                       size="sm"
//                       variant="outline"
//                       onClick={() => onAction?.('assign_task', staff.id)}
//                     >
//                       + 指派工作
//                     </Button>
//                   </div>
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>
//       </CardContent>
//     </Card>
//   );
// }

// src/components/dashboard/admin/widgets/StaffWorkloadWidget.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import {
  CheckCircle,
  Clock,
  AlertCircle,
  ChevronDown,
  ChevronRight,
  Briefcase,
  MessageSquare,
  ExternalLink,
  FileText,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// 🔥 定義員工資料的型別（包含專案列表）
interface StaffData {
  id: string;
  name: string;
  email: string;
  image: string | null;
  role: string;
  position: string | null;
  isActive?: boolean;
  workloadCount: number;
  workloadScore: number;
  activeTasks: {
    id: string;
    title: string;
    isCompleted: boolean;
    isConfirmed: boolean;
    targetDate: string | null;
    deadline: string | null;
    project: {
      id: string;
      title: string;
      status: string;
    } | null;
    phase: {
      id: string;
      name: string;
    } | null;
  }[];
  todos: {
    id: string;
    Title: string;
    completed: boolean;
    targetDate: string | null;
  }[];
}

interface StaffWorkloadWidgetProps {
  data: StaffData[];
  metricConfig?: any;
}

export function StaffWorkloadWidget({ data, metricConfig }: StaffWorkloadWidgetProps) {
  const [expandedStaff, setExpandedStaff] = useState<string | null>(null);
  const [showProjectMenu, setShowProjectMenu] = useState<string | null>(null);
  const [showVersionMenu, setShowVersionMenu] = useState<string | null>(null);
  const router = useRouter();

  if (!data || data.length === 0) {
    return <div className="text-center text-gray-400 py-8">暫無員工數據</div>;
  }

  const toggleExpand = (staffId: string) => {
    setExpandedStaff(expandedStaff === staffId ? null : staffId);
    // 關閉所有選單
    setShowProjectMenu(null);
    setShowVersionMenu(null);
  };

  // 🔥 從員工的 activeTasks 中提取專案列表
  const getStaffProjects = (staff: StaffData) => {
    const projectMap = new Map<string, { id: string; title: string; role: string }>();
    
    staff.activeTasks.forEach((task) => {
      if (task.project) {
        if (!projectMap.has(task.project.id)) {
          projectMap.set(task.project.id, {
            id: task.project.id,
            title: task.project.title,
            role: 'STAFF',
          });
        }
      }
    });

    return Array.from(projectMap.values());
  };

  // 🔥 處理「員工的任務」按鈕點擊
  const handleViewStaffTasks = (staff: StaffData) => {
    const projects = getStaffProjects(staff);
    
    if (projects.length === 0) {
      alert('該員工目前沒有參與任何專案');
      return;
    }
    
    if (projects.length === 1) {
      router.push(`/dashboard/mytasks/${projects[0].id}`);
    } else {
      setShowProjectMenu(showProjectMenu === staff.id ? null : staff.id);
      setShowVersionMenu(null);
    }
  };

  // 🔥 處理「工作版本」按鈕點擊
  const handleViewWorkVersions = (staff: StaffData) => {
    const projects = getStaffProjects(staff);
    
    if (projects.length === 0) {
      alert('該員工目前沒有參與任何專案，因此沒有工作版本');
      return;
    }
    
    if (projects.length === 1) {
      // 🔥 修正：使用正確的 path
      router.push(`/dashboard/workversions/${projects[0].id}`);
    } else {
      setShowVersionMenu(showVersionMenu === staff.id ? null : staff.id);
      setShowProjectMenu(null);
    }
  };

  return (
    <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
      {data.map((staff: StaffData) => {
        const isExpanded = expandedStaff === staff.id;
        const showProjectMenuForStaff = showProjectMenu === staff.id;
        const showVersionMenuForStaff = showVersionMenu === staff.id;
        const projects = getStaffProjects(staff);
        
        return (
          <div
            key={staff.id}
            className={cn(
              "border rounded-lg p-2 transition",
              isExpanded ? "border-blue-400 shadow-md bg-blue-50/30" : "hover:bg-gray-50"
            )}
          >
            {/* ===== 員工摘要 ===== */}
            <div 
              className="flex items-center justify-between cursor-pointer"
              onClick={() => toggleExpand(staff.id)}
            >
              <div className="flex items-center gap-2 min-w-0">
                <Avatar className="w-8 h-8">
                  <AvatarFallback className="bg-blue-100 text-blue-600 text-xs">
                    {staff.name?.charAt(0).toUpperCase() || '?'}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <div className="flex items-center gap-1">
                    <span className="text-sm font-medium truncate">{staff.name}</span>
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    )}
                  </div>
                  <div className="text-xs text-gray-500 truncate">
                    {staff.position || staff.role || '員工'}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-2 flex-shrink-0">
                <div className="text-right">
                  <div className="text-xs font-medium">
                    {staff.workloadCount || 0} 項工作
                  </div>
                  <div className="text-xs text-gray-400">
                    {staff.workloadScore && staff.workloadScore > 60 ? '忙碌' : 
                     staff.workloadScore && staff.workloadScore > 30 ? '適中' : '空閒'}
                  </div>
                </div>
                <div className="w-16">
                  <Progress value={staff.workloadScore || 0} className="h-1.5" />
                </div>
              </div>
            </div>

            {/* ===== 展開的詳細內容 ===== */}
            {isExpanded && (
              <div className="mt-3 pt-3 border-t border-blue-200 space-y-3">
                
                {/* 員工基本資訊 */}
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="flex items-center gap-1 text-gray-600">
                    <span className="font-medium">職位:</span>
                    <span>{staff.position || '未設定'}</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-600">
                    <span className="font-medium">角色:</span>
                    <span>{staff.role}</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-600">
                    <span className="font-medium">Email:</span>
                    <span className="truncate">{staff.email || '未設定'}</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-600">
                    <span className="font-medium">活躍:</span>
                    <span>{staff.isActive !== false ? '✅ 是' : '❌ 否'}</span>
                  </div>
                </div>

                {/* 參與的專案列表 */}
                {projects.length > 0 && (
                  <div>
                    <h5 className="text-xs font-medium text-gray-600 mb-1">
                      📁 參與專案 ({projects.length})
                    </h5>
                    <div className="flex flex-wrap gap-1">
                      {projects.map((project) => (
                        <Badge 
                          key={project.id} 
                          variant="outline" 
                          className="text-xs px-1.5 py-0.5 cursor-pointer hover:bg-blue-50"
                          onClick={() => router.push(`/dashboard/mytasks/${project.id}`)}
                        >
                          {project.title}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {/* 專案任務列表 */}
                {staff.activeTasks && staff.activeTasks.length > 0 && (
                  <div>
                    <h5 className="text-xs font-medium text-gray-600 mb-1">
                      📋 專案任務 ({staff.activeTasks.length})
                    </h5>
                    <div className="space-y-1 max-h-32 overflow-y-auto">
                      {staff.activeTasks.map((task: any) => (
                        <div 
                          key={task.id} 
                          className="flex items-center justify-between text-xs p-1.5 bg-gray-50 rounded hover:bg-gray-100"
                        >
                          <div className="flex items-center gap-1.5 min-w-0">
                            {task.isCompleted ? (
                              <CheckCircle className="w-3 h-3 text-green-500 flex-shrink-0" />
                            ) : (
                              <Clock className="w-3 h-3 text-yellow-500 flex-shrink-0" />
                            )}
                            <span className="truncate">{task.title}</span>
                            <Badge variant="outline" className="text-xs px-1 py-0">
                              {task.project?.title || '無專案'}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            {task.deadline && (
                              <span className="text-xs text-gray-400">
                                📅 {new Date(task.deadline).toLocaleDateString()}
                              </span>
                            )}
                            {task.isConfirmed ? (
                              <span className="text-xs text-green-600 bg-green-50 px-1.5 py-0.5 rounded">
                                ✅ 已確認
                              </span>
                            ) : (
                              <span className="text-xs text-yellow-600 bg-yellow-50 px-1.5 py-0.5 rounded">
                                ⏳ 待確認
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 個人待辦 */}
                {staff.todos && staff.todos.length > 0 && (
                  <div>
                    <h5 className="text-xs font-medium text-gray-600 mb-1">
                      ✅ 個人待辦 ({staff.todos.length})
                    </h5>
                    <div className="space-y-1 max-h-20 overflow-y-auto">
                      {staff.todos.map((todo: any) => (
                        <div 
                          key={todo.id} 
                          className="flex items-center justify-between text-xs p-1.5 bg-gray-50 rounded"
                        >
                          <div className="flex items-center gap-1.5 min-w-0">
                            {todo.completed ? (
                              <CheckCircle className="w-3 h-3 text-green-500 flex-shrink-0" />
                            ) : (
                              <AlertCircle className="w-3 h-3 text-yellow-500 flex-shrink-0" />
                            )}
                            <span className="truncate">{todo.Title}</span>
                          </div>
                          {todo.targetDate && (
                            <span className="text-xs text-gray-400 flex-shrink-0">
                              📅 {new Date(todo.targetDate).toLocaleDateString()}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 統計摘要 */}
                <div className="flex gap-2 text-xs text-gray-500 pt-1 border-t border-gray-100">
                  <span>✅ 已完成: {staff.activeTasks?.filter((t: any) => t.isCompleted).length || 0}</span>
                  <span>⏳ 進行中: {staff.activeTasks?.filter((t: any) => !t.isCompleted).length || 0}</span>
                  <span>📋 待辦: {staff.todos?.length || 0}</span>
                </div>

                {/* 🔥 操作按鈕 */}
                <div className="flex flex-wrap gap-2">
                  
                  {/* 1. 員工的任務按鈕 */}
                  <div className="relative">
                    <Button 
                      size="sm" 
                      variant="outline"
                      className="text-xs"
                      onClick={() => handleViewStaffTasks(staff)}
                    >
                      <Briefcase className="w-3 h-3 mr-1" />
                      員工的任務
                      {projects.length > 1 && (
                        <ChevronDown className="w-3 h-3 ml-1" />
                      )}
                    </Button>

                    {/* 專案選單彈窗 */}
                    {showProjectMenuForStaff && projects.length > 1 && (
                      <div className="absolute top-full left-0 mt-1 bg-white border rounded-lg shadow-lg z-50 min-w-[200px] py-1">
                        <div className="px-3 py-1.5 text-xs text-gray-500 border-b">
                          選擇要查看的專案
                        </div>
                        {projects.map((project) => (
                          <button
                            key={project.id}
                            className="w-full text-left px-3 py-2 text-sm hover:bg-blue-50 transition flex items-center justify-between"
                            onClick={() => {
                              router.push(`/dashboard/mytasks/${project.id}`);
                              setShowProjectMenu(null);
                            }}
                          >
                            <span className="truncate">{project.title}</span>
                            <ExternalLink className="w-3 h-3 text-gray-400 ml-2 flex-shrink-0" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* 2. 🔥 員工的工作版本按鈕 */}
                  <div className="relative">
                    <Button 
                      size="sm" 
                      variant="outline"
                      className="text-xs"
                      onClick={() => handleViewWorkVersions(staff)}
                    >
                      <FileText className="w-3 h-3 mr-1" />
                      工作版本
                      {projects.length > 1 && (
                        <ChevronDown className="w-3 h-3 ml-1" />
                      )}
                    </Button>

                    {/* 🔥 版本選單彈窗 */}
                    {showVersionMenuForStaff && projects.length > 1 && (
                      <div className="absolute top-full left-0 mt-1 bg-white border rounded-lg shadow-lg z-50 min-w-[200px] py-1">
                        <div className="px-3 py-1.5 text-xs text-gray-500 border-b">
                          選擇要查看版本的專案
                        </div>
                        {projects.map((project) => (
                          <button
                            key={project.id}
                            className="w-full text-left px-3 py-2 text-sm hover:bg-blue-50 transition flex items-center justify-between"
                            onClick={() => {
                              // 🔥 修正：使用正確的 path
                              router.push(`/dashboard/workversions/${project.id}`);
                              setShowVersionMenu(null);
                            }}
                          >
                            <span className="truncate">{project.title}</span>
                            <ExternalLink className="w-3 h-3 text-gray-400 ml-2 flex-shrink-0" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}