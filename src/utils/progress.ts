import { Goal } from '@/types/models';
export const aggregateProgress=(goals:Goal[])=>goals.length?goals.reduce((a,g)=>a+Math.min(g.currentValue/g.targetValue,1),0)/goals.length:0;
