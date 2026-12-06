"use client";
import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL as string, (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) as string);
export default function Test() {
  const [txt, setTxt] = useState("cargando...");
  useEffect(() => {
    (async () => {
      const { data, error } = await supabase.from("servicios").select("*").eq("activo", true);
      setTxt("ERROR: " + (error ? error.message : "sin error") + " | DATOS: " + JSON.stringify(data));
    })();
  }, []);
  return <div style={{ padding: 20, wordBreak: "break-all" }}>{txt}</div>;
}
