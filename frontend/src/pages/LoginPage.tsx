import { FormEvent, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";

import { config } from "../app/config";
import { useAuth } from "../app/AuthContext";
import { Alert, Field } from "../components/ui";
import { errorMessage } from "../services/http";

export function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? "/";
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to={from} replace />;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await login(username.trim(), password);
      navigate(from, { replace: true });
    } catch (err) {
      const text = errorMessage(err);
      setError(text.includes("No active account") || text.startsWith("detail") ? "Usuario o contraseña incorrectos." : text);
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f4f6f8] px-4 py-8 sm:px-8">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-2 bg-[#70233f]" />
      <div className="grid w-full max-w-6xl overflow-hidden rounded-2xl bg-white shadow-[0_24px_80px_-30px_rgba(15,23,42,0.28)] md:min-h-[620px] md:grid-cols-[0.92fr_1.08fr]">
        <section className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-[#70233f] to-[#45172b] p-10 md:flex lg:p-12">
          <div aria-hidden="true" className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
          <div className="relative z-10 flex items-center gap-3 text-white">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/10" aria-hidden="true">SGD</div>
            <div><p className="text-sm font-semibold tracking-wide">HUARMY SGD</p><p className="text-xs text-white/65">Gestión documental</p></div>
          </div>
          <div className="relative z-10 flex flex-1 items-center justify-center py-5">
            <img src="/images/SGD.png" alt="Personaje del Sistema de Gestión Documental de Huarmey" className="max-h-[390px] w-full object-contain drop-shadow-2xl" />
          </div>
          <div className="relative z-10 max-w-sm text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-200">Municipalidad Provincial</p>
            <p className="mt-2 text-lg font-medium">{config.institutionName}</p>
            <p className="mt-2 text-sm leading-6 text-white/65">Plataforma institucional para la gestión segura y ordenada de documentos.</p>
          </div>
        </section>
        <section className="flex items-center justify-center px-6 py-10 sm:px-12 md:px-12 lg:px-16">
          <div className="w-full max-w-md">
            <div className="mb-8">
              <div className="mb-7 flex items-center gap-3 md:hidden"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#70233f] text-sm font-bold text-white">H</div><span className="text-sm font-semibold text-slate-800">HUARMY SGD</span></div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#8b3d56]">Acceso institucional</p>
              <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Bienvenido</h1>
              <p className="mt-2 text-sm leading-6 text-slate-500">Ingrese sus credenciales institucionales para continuar.</p>
            </div>
            <form onSubmit={submit} className="space-y-5">
              {error && <Alert>{error}</Alert>}
              <Field label="Usuario"><input className="input mt-1 rounded-lg px-3.5 py-3 focus:border-[#8b3d56] focus:ring-[#8b3d56]" autoComplete="username" required autoFocus value={username} onChange={(e) => setUsername(e.target.value)} /></Field>
              <Field label="Contraseña"><input className="input mt-1 rounded-lg px-3.5 py-3 focus:border-[#8b3d56] focus:ring-[#8b3d56]" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} /></Field>
              <button type="submit" className="btn mt-1 w-full rounded-lg bg-[#70233f] py-3.5 font-semibold text-white shadow-sm transition hover:bg-[#5b1b33] focus:ring-[#8b3d56]" disabled={busy}>{busy ? "Ingresando…" : "Ingresar"}</button>
            </form>
            <div className="mt-8 flex items-center justify-center gap-2 border-t border-slate-100 pt-5 text-xs text-slate-400">Acceso protegido · Uso institucional</div>
          </div>
        </section>
      </div>
    </main>
  );
}
