import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL as string, (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) as string);
export async function GET() {
  const { data: servicios } = await supabase.from("servicios").select("*").eq("activo", true).order("id");
  const { data: horarios } = await supabase.from("horarios").select("*").order("id");
  const { data: citas } = await supabase.from("citas").select("*").order("id");
  return NextResponse.json({ servicios: servicios || [], horarios: horarios || [], citas: citas || [] });
}
export async function POST(req: Request) {
  const body = await req.json();
  const { data, error } = await supabase.from("citas").insert([body]).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json(data);
}
