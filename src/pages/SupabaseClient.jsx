import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://qdrjneozwsurmjyycrfz.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFkcmpuZW96d3N1cm1qeXljcmZ6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI3MTc0NTEsImV4cCI6MjA3ODI5MzQ1MX0.YOpgwvs4AsK0qAhQEpungK883nKJq2hKj0naedBwqcY'
export const supabase = createClient(supabaseUrl, supabaseKey,{
     auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true, // Keep this true for email sign-in links
  },
})
