import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL as string, (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) as string);
export async function GET() {
  const s = await supabase.from("servicios").select("*").eq("activo", true);
  return NextResponse.json({ url: process.env.NEXT_PUBLIC_SUPABASE_URL, key_inicio: (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || "").slice(0, 20), error: s.error?.message || "sin error", data: s.data });
}
