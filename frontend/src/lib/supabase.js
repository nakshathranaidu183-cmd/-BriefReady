import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
    throw new Error("Missing Supabase environment variables.");
}

export const supabase = createClient(supabaseUrl, supabaseKey);

// Public client for browsing published freelancer profiles
export const publicSupabase = createClient(supabaseUrl, supabaseKey, {
    auth: {
        storageKey: "briefready-public-auth",
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
    },
});

export async function ensureAnonymousUser() {
    const { data: sessionData, error: sessionError } =
        await supabase.auth.getSession();

    if (sessionError) throw sessionError;

    if (sessionData.session) {
        const { data, error } = await supabase.auth.getUser();

        if (!error && data.user) {
            return data.user;
        }

        // Existing session is invalid or expired.
        await supabase.auth.signOut();
    }

    const { data, error } = await supabase.auth.signInAnonymously();

    if (error) throw error;

    return data.user;
}