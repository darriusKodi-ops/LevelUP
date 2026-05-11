import { aggregateProgress } from '@/utils/progress';
test('aggregate progress',()=>{expect(aggregateProgress([{currentValue:5,targetValue:10} as any,{currentValue:10,targetValue:10} as any])).toBe(0.75)});
