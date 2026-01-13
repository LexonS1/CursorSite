import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
	throw new Error(
		"Missing required Supabase environment variables: NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY must be set",
	);
}

// TypeScript type narrowing: after validation, these are guaranteed to be strings
const validatedSupabaseUrl: string = supabaseUrl;
const validatedSupabaseAnonKey: string = supabaseAnonKey;

export const supabase = createClient(validatedSupabaseUrl, validatedSupabaseAnonKey);

// For server-side usage with Clerk JWT
export function createSupabaseClient(supabaseAccessToken?: string) {
	return createClient(validatedSupabaseUrl, validatedSupabaseAnonKey, {
		global: {
			headers: supabaseAccessToken ? { Authorization: `Bearer ${supabaseAccessToken}` } : {},
		},
	});
}
