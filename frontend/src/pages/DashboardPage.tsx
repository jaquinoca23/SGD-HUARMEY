import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { Alert, Spinner } from "../components/ui";
import { useAuth } from "../app/AuthContext";
import { dashboardApi } from "../services/api";
import { errorMessage } from "../services/http";
import type { DashboardItem, DashboardSummary } from "../types";

function Row({ item }: { item: DashboardItem }) {
  const content = (
    <div className={`flex items-center justify-between gap-4 rounded-xl px-4 py-3.5 transition ${item.indent ? "ml-4 border-l-2 border-slate-200 pl-5" : ""} ${item.link && item.available ? "hover:bg-slate-50" : ""}`}>
      <div className="min-w-0">
        <p className="font-semibold text-slate-800">{item.label}</p>
        <p className="mt-0.5 text-sm leading-relaxed text-slate-500">{item.description}</p>
        {!item.available && <p className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">Disponible en la Fase 2</p>}
      </div>
      <span className={`inline-flex h-11 min-w-11 shrink-0 items-center justify-center rounded-xl px-3 text-lg font-bold tabular-nums ${item.available ? "bg-teal-50 text-teal-800" : "bg-slate-100 text-slate-400"}`} aria-label={item.available ? `${item.value} documentos` : "No disponible todavía"}>
        {item.available ? item.value : "—"}
      </span>
    </div>
  );
  return item.link && item.available ? <Link to={item.link} className="block rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600">{content}</Link> : <div>{content}</div>;
}

export function DashboardPage() {
  const { user, can } = useAuth();
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(() => {
    setLoading(true);
    dashboardApi.summary()
      .then((data) => { setSummary(data); setError(null); })
      .catch((e) => setError(errorMessage(e)))
      .finally(() => setLoading(false));
  }, []);

  useEffect(load, [load]);
  const canCreate = can("documents.create");

  return (
    <div className="mx-auto max-w-7xl space-y-6 lg:space-y-8">
      <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-teal-950 to-teal-800 px-6 py-8 text-white shadow-lg shadow-teal-950/10 sm:px-9 sm:py-10">
        <div className="pointer-events-none absolute -right-16 -top-24 -z-10 h-80 w-80 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-4 -top-12 -z-10 h-56 w-56 rounded-full border border-white/10" />
        <div className="flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-200">HUARMY · GESTIÓN DOCUMENTAL</p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Hola, {user?.full_name?.split(" ")[0] || "bienvenido"}</h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-teal-50/80 sm:text-base">Este es tu espacio de trabajo. Revisa la actividad de tu oficina y continúa con tus documentos.</p>
          </div>
          {canCreate && <Link to="/nuevo-documento" className="inline-flex w-fit items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-teal-950 shadow-sm transition hover:bg-teal-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-teal-900"><span className="text-lg" aria-hidden="true">＋</span> Crear documento</Link>}
        </div>
      </section>

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1.05fr)_minmax(340px,0.95fr)]">
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm" aria-label="Resumen de documentos">
          <div className="flex items-center justify-between gap-4 border-b border-slate-100 px-5 py-5 sm:px-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-teal-700">Actividad</p>
              <h2 className="mt-1 text-lg font-bold tracking-tight text-slate-900">{summary?.title ?? "Mis documentos"}</h2>
              <p className="mt-1 text-sm text-slate-500">{summary?.subtitle ?? "Resumen de los documentos principales"}</p>
            </div>
            <button type="button" onClick={load} disabled={loading} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-lg text-slate-500 transition hover:border-teal-200 hover:bg-teal-50 hover:text-teal-800 disabled:opacity-50" aria-label="Actualizar resumen" title="Actualizar"><span aria-hidden="true">↻</span></button>
          </div>
          {loading && !summary ? <Spinner /> : error ? <div className="p-5"><Alert>{error}</Alert></div> : <div className="space-y-1 p-3 sm:p-4">{summary?.items.map((item: DashboardItem) => <Row key={item.key} item={item} />)}</div>}
        </section>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm" aria-label="Información del sistema">
          <div className="border-b border-slate-100 px-5 py-5 sm:px-6">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-teal-700">Tu SGD</p>
            <h2 className="mt-1 text-lg font-bold tracking-tight text-slate-900">Documentos en un solo lugar</h2>
            <p className="mt-1 text-sm text-slate-500">Una gestión más ordenada, accesible y trazable.</p>
          </div>
          <div className="grid gap-3 p-4 sm:grid-cols-2">
            {[
              ["01", "Consulta rápida", "Encuentra información de forma sencilla."],
              ["02", "Seguimiento", "Conoce el estado y la ruta documental."],
              ["03", "Menos papel", "Impulsa una gestión más eficiente."],
              ["04", "Acceso seguro", "La información según tus permisos."],
            ].map(([number, title, text]) => <div key={number} className="rounded-xl bg-slate-50 p-4"><span className="text-xs font-bold tracking-widest text-teal-700">{number}</span><h3 className="mt-2 text-sm font-bold text-slate-800">{title}</h3><p className="mt-1 text-sm leading-relaxed text-slate-500">{text}</p></div>)}
          </div>
        </section>
      </div>
    </div>
  );
}
