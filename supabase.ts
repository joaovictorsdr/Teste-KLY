
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm';

const supabaseUrl = 'https://xyzpezglgbpeklwhtcgw.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh5enBlemdsZ2JwZWtsd2h0Y2d3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA1ODYwNzgsImV4cCI6MjA4NjE2MjA3OH0.skuN203n8Q8F6v5YkFs2ya4WL-BHfmv4hjwTcQBquSg';

export const supabase = createClient(supabaseUrl, supabaseKey);
