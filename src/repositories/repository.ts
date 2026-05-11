import AsyncStorage from '@react-native-async-storage/async-storage';
import { Goal } from '@/types/models';
const KEY='levelup_goals';
export const GoalRepository={async list():Promise<Goal[]>{const raw=await AsyncStorage.getItem(KEY); return raw?JSON.parse(raw):[];},async save(goals:Goal[]){await AsyncStorage.setItem(KEY,JSON.stringify(goals));}};
