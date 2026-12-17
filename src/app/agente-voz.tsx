"use client";

import { useEffect, useRef } from "react";

// Botón flotante de Even (agente de voz de ElevenLabs).
// El id del agente no es secreto: solo dice qué agente mostrar.
const agenteId = process.env.NEXT_PUBLIC_ELEVENLABS_AGENT_ID;
const SCRIPT = "https://unpkg.com/@elevenlabs/convai-widget-embed";

export default function AgenteVoz({ className }: { className?: string }) {
  const caja = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!agenteId || !caja.current) return;

    if (!document.querySelector(`script[src="${SCRIPT}"]`)) {
      const s = document.createElement("script");
      s.src = SCRIPT;
      s.async = true;
      s.type = "text/javascript";
      document.body.appendChild(s);
    }

    const w = document.createElement("elevenlabs-convai");
    w.setAttribute("agent-id", agenteId);
    w.setAttribute("action-text", "Pregúntale a Even");
    w.setAttribute("start-call-text", "Hablar con Even");
    w.setAttribute("end-call-text", "Terminar");
    w.setAttribute("expand-text", "Pregúntale a Even");
    w.setAttribute("listening-text", "Escuchando…");
    w.setAttribute("speaking-text", "Even está hablando");
    w.setAttribute("avatar-orb-color-1", "#14B8A6");
    w.setAttribute("avatar-orb-color-2", "#0F172A");
    caja.current.appendChild(w);
    return () => w.remove();
  }, []);

  return <div ref={caja} className={className} />;
}
