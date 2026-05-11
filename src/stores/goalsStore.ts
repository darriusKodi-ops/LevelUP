import { create } from 'zustand';
import { Goal } from '@/types/models';
import { GoalRepository } from '@/repositories/repository';
import { randomUUID } from 'expo-crypto';
interface State{goals:Goal[]; load:()=>Promise<void>; add:(g:Omit<Goal,'id'|'createdAt'|'currentValue'>)=>Promise<void>}
export const useGoalsStore=create<State>((set,get)=>({goals:[],load:async()=>set({goals:await GoalRepository.list()}),add:async(g)=>{const goal={...g,id:randomUUID(),createdAt:new Date().toISOString(),currentValue:0};const goals=[...get().goals,goal];await GoalRepository.save(goals);set({goals});}}));
