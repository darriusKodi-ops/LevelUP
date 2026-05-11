import { Tabs } from 'expo-router';
import { COLORS } from '@/constants/design';
export default function TabsLayout(){return <Tabs screenOptions={{headerShown:false,tabBarStyle:{height:64,borderTopColor:COLORS.gray200,backgroundColor:COLORS.white}}}><Tabs.Screen name='today' options={{title:'Today'}}/><Tabs.Screen name='goals' options={{title:'Goals'}}/><Tabs.Screen name='chat' options={{title:'Chat'}}/><Tabs.Screen name='insights' options={{title:'Insights'}}/><Tabs.Screen name='settings' options={{title:'Settings'}}/></Tabs>; }
