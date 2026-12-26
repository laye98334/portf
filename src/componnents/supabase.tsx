import { createClient } from "@supabase/supabase-js";

const supabaseUrl ='https://tjnneyjbpceblgpoledm.supabase.co'
const supabaseKey = 'sb_publishable_2jN2avrL3bWQ2CBF0sLUCw_bxXsrKQF'

export const supabase = createClient(supabaseUrl, supabaseKey);