const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  'https://pcujbscpakqpdxfgqdkx.supabase.co',
  'sb_publishable_RlXoNZdhgdHb8uvzazdq2Q_VGYuplBA'
);

async function test() {
  const { data, error } = await supabase
    .from('polling_tables')
    .select('*');

  console.log('DATA:', data);
  console.log('ERROR:', error);
}

test();