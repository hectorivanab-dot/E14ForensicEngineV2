import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://pcujbscpakqpdxfgqdkx.supabase.co';
const supabaseKey = 'sb_publishable_RlXoNZdhgdHb8uvzazdq2Q_VGYuplBA';

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);