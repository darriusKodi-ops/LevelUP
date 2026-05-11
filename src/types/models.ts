export type Timeframe='daily'|'weekly'|'monthly'|'yearly'|'lifetime';
export interface User{ id:string; name:string; email:string; checkInTime:string; tone:'gentle'|'direct'|'honest'; conversationLength:'short'|'medium'|'long'; createdAt:string }
export interface Goal{ id:string; userId:string; title:string; timeframe:Timeframe; targetValue:number; unit:string; currentValue:number; parentGoalId?:string; createdAt:string; completedAt?:string }
export interface ProgressEntry{ id:string; goalId:string; value:number; source:'manual'|'conversation'|'device'; deviceMetric?:string; timestamp:string }
