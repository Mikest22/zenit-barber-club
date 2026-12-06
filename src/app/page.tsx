"use client";
import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
);

export default function Page() {
  const [servicios, setServicios] = useState<any[]>([]);
  const [horarios, setHorarios] = useState<any[]>([]);
  const [barbero, setBarbero] = useState("Erika");
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [servicioId, setServicioId] = useState<number | null>(null);
  const [fecha, setFecha] = useState(new Date().toISOString().slice(0, 10));
  const [hora, setHora] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const load = async () => {
      const { data: s } = await supabase.from("servicios").select("*").eq("activo", true).eq("barbero", "Erika").order("id");
      if (s) { setServicios(s); if (s.length > 0) setServicioId(s[0].id); }
      const { data: h } = await supabase.from("horarios").select("*").eq("barbero", "Erika").order("id");
      if (h) setHorarios(h);
    };
    load();
  }, []);

  const dias = ["Domingo","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"];
  const diaNombre = dias[new Date(fecha + "T12:00:00").getDay()];
  const horarioHoy = horarios.find((x) => x.dia === diaNombre && x.trabaja === true);

  const agendar = async () => {
    if (!servicioId || !nombre || !telefono || !hora) { setMsg("Llena nombre, teléfono, servicio, fecha y hora"); return; }
    const servicio = servicios.find((x) => x.id === servicioId);
    const { error } = await supabase.from("citas").insert([{ barbero: "Erika", servicio: servicio?.nombre, cliente_nombre: nombre, telefono, fecha, hora, estado: "pendiente" }]);
    if (error) setMsg("Error: " + error.message);
    else { setMsg("✅ Cita agendada con Erika, " + servicio?.nombre + " el " + fecha + " a las " + hora); setNombre(""); setTelefono(""); setHora(""); }
  };

  return (
    <div style={{ maxWidth: 480, margin: "0 auto", padding: 16, fontFamily: "sans-serif", background: "#0b0b0b", color: "white", minHeight: "100vh" }}>
      <h1 style={{ fontSize: 28, fontWeight: 800 }}>ZENIT BARBER CLUB</h1>
      <p style={{ opacity: 0.7 }}>Agenda con Erika</p>
      <h2 style={{ marginTop: 20 }}>Servicios</h2>
      {servicios.length === 0 ? <p>Aún no hay servicios</p> : servicios.map((s) => (
        <button key={s.id} onClick={() => setServicioId(s.id)} style={{ display: "block", width: "100%", textAlign: "left", padding: 12, marginBottom: 8, borderRadius: 12, border: servicioId === s.id ? "2px solid #d4af37" : "1px solid #333", background: "#1a1a1a", color: "white" }}>
          <b>{s.nombre}</b> — Adulto ${s.precio_adulto} / Niño ${s.precio_nino} — {s.duracion_min} min
        </button>
      ))}
      <h2 style={{ marginTop: 20 }}>Agendar</h2>
      <input value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Tu nombre" style={{ width: "100%", padding: 12, marginBottom: 8, borderRadius: 10, border: "1px solid #333", background: "#1a1a1a", color: "white" }} />
      <input value={telefono} onChange={(e) => setTelefono(e.target.value)} placeholder="Tu WhatsApp" style={{ width: "100%", padding: 12, marginBottom: 8, borderRadius: 10, border: "1px solid #333", background: "#1a1a1a", color: "white" }} />
      <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} style={{ width: "100%", padding: 12, marginBottom: 8, borderRadius: 10, border: "1px solid #333", background: "#1a1a1a", color: "white" }} />
      <input value={hora} onChange={(e) => setHora(e.target.value)} placeholder="Hora ej. 16:00" style={{ width: "100%", padding: 12, marginBottom: 8, borderRadius: 10, border: "1px solid #333", background: "#1a1a1a", color: "white" }} />
      {!horarioHoy ? <p>Erika no trabaja este día ({diaNombre})</p> : <p style={{ opacity: 0.7 }}>Erika trabaja {diaNombre} de {horarioHoy.hora_inicio} a {horarioHoy.hora_fin}</p>}
      <button onClick={agendar} style={{ width: "100%", padding: 14, borderRadius: 12, background: "#d4af37", color: "black", fontWeight: 800, border: "none" }}>Agendar cita</button>
      {msg && <p style={{ marginTop: 12 }}>{msg}</p>}
      <p style={{ marginTop: 20, opacity: 0.5, fontSize: 12 }}>PIN Erika: 1234 — Panel: /admin</p>
    </div>
  );
}
