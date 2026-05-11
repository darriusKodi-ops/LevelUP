import { create } from 'zustand';
export const useAppStore=create<{onboarded:boolean; setOnboarded:(v:boolean)=>void}>((set)=>({onboarded:false,setOnboarded:(v)=>set({onboarded:v})}));
