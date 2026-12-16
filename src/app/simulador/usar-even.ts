"use client";

import { useCallback, useEffect, useRef, useState, type Dispatch, type SetStateAction } from "react";
import type { Fase } from "./orbe";
import { preguntas, responder, type Gasto, type Pregunta, type Tarea } from "./datos";

// "grafico": la burbuja de Even trae un gráfico de pastel de los gastos.
export type Mensaje = { id: number; deUsuario: boolean; texto: string; grafico?: boolean };

// Tiempos de la demo (en milisegundos).
const MS_ESCUCHAR = 1000;
const MS_PENSAR = 1100;
const MS_POR_LETRA = 22;

const sinMovimiento = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// El "motor" de Even en la demo: escucha → piensa → habla, con respuestas de ejemplo.
export function useEven(
  tareas: Tarea[],
  setTareas: Dispatch<SetStateAction<Tarea[]>>,
  gastos: Gasto[],
  setGastos: Dispatch<SetStateAction<Gasto[]>>,
) {
  const [fase, setFase] = useState<Fase>("reposo");
  const [conversacion, setConversacion] = useState(false);
  const [mensajes, setMensajes] = useState<Mensaje[]>([]);
  const [enVivo, setEnVivo] = useState<string | null>(null); // lo que "estás diciendo"
  const [pregunta, setPregunta] = useState("");
  const [respuesta, setRespuesta] = useState("");

  const temporizadores = useRef<number[]>([]);
  const ocupado = useRef(false);
  const siguienteId = useRef(1);
  // La respuesta que se está escribiendo, para poder terminarla de una al tocar "Callar".
  const hablando = useRef<{ id: number; texto: string } | null>(null);
  const enConversacion = useRef(false);

  const limpiar = () => {
    temporizadores.current.forEach((t) => window.clearTimeout(t));
    temporizadores.current = [];
  };
  const despues = (fn: () => void, ms: number) => {
    temporizadores.current.push(window.setTimeout(fn, ms));
  };
  useEffect(() => () => limpiar(), []);

  const alTerminar = () => {
    ocupado.current = false;
    hablando.current = null;
    setFase(enConversacion.current ? "espera" : "reposo");
  };

  const preguntar = useCallback(
    (p: Pregunta) => {
      if (ocupado.current) return;
      ocupado.current = true;
      limpiar();
      const rapido = sinMovimiento();
      setPregunta(p.texto);
      setRespuesta("");

      // 1. Escuchando: la pregunta se va "dictando".
      setFase("escuchando");
      const letras = p.texto.length;
      if (rapido) setEnVivo(p.texto);
      else
        for (let i = 1; i <= letras; i++) {
          despues(() => setEnVivo(p.texto.slice(0, i)), (MS_ESCUCHAR * i) / letras);
        }

      // 2. Pensando.
      despues(() => {
        setEnVivo(null);
        setMensajes((m) => [...m, { id: siguienteId.current++, deUsuario: true, texto: p.texto }]);
        setFase("pensando");
      }, MS_ESCUCHAR + 150);

      // 3. Hablando: la respuesta se escribe poco a poco.
      despues(() => {
        const texto = responder(p, tareas, gastos);
        if (p.tipo === "gasto" && p.gasto) {
          const nuevo = p.gasto;
          setGastos((gs) => [{ id: Date.now(), ...nuevo }, ...gs]);
        }
        if (p.tipo === "agregar" && p.tarea) {
          const nueva = p.tarea;
          setTareas((ts) => [...ts, { id: Date.now(), titulo: nueva.titulo, dias: nueva.dias, hecha: false }]);
        }
        const id = siguienteId.current++;
        hablando.current = { id, texto };
        const grafico = p.tipo === "grafico" && gastos.length > 0;
        setMensajes((m) => [...m, { id, deUsuario: false, texto: rapido ? texto : "", grafico }]);
        setFase("hablando");
        if (rapido) {
          setRespuesta(texto);
          despues(alTerminar, 600);
          return;
        }
        for (let i = 1; i <= texto.length; i++) {
          despues(() => {
            const parte = texto.slice(0, i);
            setRespuesta(parte);
            setMensajes((m) => m.map((x) => (x.id === id ? { ...x, texto: parte } : x)));
          }, i * MS_POR_LETRA);
        }
        despues(alTerminar, texto.length * MS_POR_LETRA + 500);
      }, MS_ESCUCHAR + 150 + MS_PENSAR);
    },
    [tareas, setTareas, gastos, setGastos],
  );

  // "Una pregunta": elige una pregunta de ejemplo distinta a la anterior.
  const unaPregunta = () => {
    const otras = preguntas.filter((p) => p.texto !== pregunta);
    preguntar(otras[Math.floor(Math.random() * otras.length)]);
  };

  // "Callar": Even deja de hablar y la respuesta queda completa en el chat.
  const callar = () => {
    limpiar();
    const h = hablando.current;
    if (h) {
      setMensajes((m) => m.map((x) => (x.id === h.id ? { ...x, texto: h.texto } : x)));
      setRespuesta(h.texto);
    }
    if (ocupado.current && !h) {
      // Si todavía estaba escuchando o pensando, se cancela la pregunta.
      setEnVivo(null);
    }
    alTerminar();
  };

  const conversar = () => {
    const activa = !enConversacion.current;
    enConversacion.current = activa;
    setConversacion(activa);
    if (!ocupado.current) setFase(activa ? "espera" : "reposo");
  };

  const borrarChat = () => {
    callar();
    setMensajes([]);
    setPregunta("");
    setRespuesta("");
  };

  return {
    fase,
    conversacion,
    mensajes,
    enVivo,
    pregunta,
    respuesta,
    preguntar,
    unaPregunta,
    callar,
    conversar,
    borrarChat,
  };
}

export type Even = ReturnType<typeof useEven>;
