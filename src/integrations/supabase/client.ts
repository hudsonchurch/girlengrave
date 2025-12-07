import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://xhxlznnjnyfywnepaoef.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhoeGx6bm5qbnlmeXduZXBhb2VmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQzNjY4OTksImV4cCI6MjA3OTk0Mjg5OX0.XbXUHdt6i45Sn2yDXR_C8U0CsfBcgFx3Nh-jTcYcbH4'

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Import the supabase client like this:
// For React:
// import { supabase } from "@/integrations/supabase/client";
// For React Native:
// import { supabase } from "@/src/integrations/supabase/client";
