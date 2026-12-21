import {createClient} from '@supabase/supabase-js';
const url=import.meta.env.VITE_SUPABASE_URL,key=import.meta.env.VITE_SUPABASE_ANON_KEY;
export const cloud=url&&key?createClient(url,key):null;
export async function readCloud(id){const {data,error}=await cloud.from('workspaces').select('data,updated_at').eq('user_id',id).maybeSingle();if(error)throw error;return data}
export async function writeCloud(id,data){const {error}=await cloud.from('workspaces').upsert({user_id:id,data,updated_at:new Date().toISOString()});if(error)throw error}
