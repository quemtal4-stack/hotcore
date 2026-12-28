"use client";

// 1. Importamos o nosso novo hook e outros componentes que serão separados
import { AdminHeader } from "@/app/admin/AdminHeader";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { useVoluntariosAdmin, Voluntario } from "@/hooks/useVoluntariosAdmin";
import { PainelCard } from "@/components/admin/PainelCard";
import { StatusBadge } from "@/components/admin/StatusBadge";
import {
  Search,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Filter,
  Loader2,
  UserCheck,
  UserX,
  Printer,
  Users,
  CheckCircle,
} from "lucide-react";
import { Toaster } from "sonner"; // Componente para exibir os toasts

// Funções utilitárias puras podem continuar aqui ou ir para um /lib/formatters
function formatarData(data: string | null | undefined) {
  if (!data) return "—";
  try {
    return new Intl.DateTimeFormat("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(new Date(data));
  } catch {
    return data;
  }
}

function contarPorStatus(voluntarios: Voluntario[]) {
    // Esta função agora recebe a lista completa, não a filtrada.
    // O ideal seria o backend retornar esses contadores, mas por agora está ótimo.
  const total = voluntarios.length;
  const ativos = voluntarios.filter((v) => v.status === "ativo").length;
  const selecionados = voluntarios.filter((v) => v.status === "selecionado").length;
  const emAnalise = voluntarios.filter((v) => v.status === "em-analise").length;
  const inativos = voluntarios.filter((v) => v.status === "inativo").length;

  return { total, ativos, selecionados, emAnalise, inativos };
}

export default function VoluntariosAdminPage() {
  // 2. O componente agora é MUITO mais simples.
  // Apenas consome o hook, que entrega tudo pronto.
  const { usuario, carregando: carregandoAuth } = useAdminAuth();
  const {
    voluntarios,
    loading,
    error,
    busca,
    setBusca,
    statusFiltro,
    setStatusFiltro,
    atualizarStatus,
  } = useVoluntariosAdmin();

  // A lógica de impressão pode permanecer, pois é puramente de UI
  function imprimirListaAtivos() {
    const conteudo = document.getElementById("lista-ativos-impressao");
    if (!conteudo) return;

    const janela = window.open("", "_blank", "width=800,height=600");
    if (!janela) {
      alert("Permita pop-ups para imprimir a lista.");
      return;
    }

    janela.document.write(`
      <html>
        <head><title>Voluntários Ativos - Hot Dogueres</title>
          <style>
            body { font-family: sans-serif; padding: 20px; color: #111827; } table { width: 100%; border-collapse: collapse; font-size: 12px; } th, td { border: 1px solid #e5e7eb; padding: 6px; text-align: left; } th { background-color: #f9fafb; }
          </style>
        </head>
        <body><h1>Lista de Voluntários Ativos</h1>${conteudo.innerHTML}
          <script>window.onload = () => { window.print(); setTimeout(() => window.close(), 100); };</script>
        </body>
      </html>
    `);
    janela.document.close();
  }

  // 3. O estado de loading agora considera ambas as fontes.
  if (carregandoAuth || (loading && voluntarios.length === 0)) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-amber-50">
        <div className="flex flex-col items-center gap-3 text-red-700">
          <Loader2 className="h-10 w-10 animate-spin" />
          <p className="font-black">Carregando voluntários...</p>
        </div>
      </div>
    );
  }
  
  // A lista filtrada agora vem diretamente do estado 'voluntarios',
  // pois o hook já a recebe filtrada do backend.
  const voluntariosAtivos = voluntarios.filter((v) => v.status === "ativo");
  const resumo = contarPorStatus(voluntarios);

  return (
    <main className="min-h-screen bg-amber-50 px-4 py-6 md:px-8 md:py-10">
      {/* O Toaster é necessário para os avisos do hook funcionarem */}
      <Toaster richColors position="top-right" />
      <div className="mx-auto max-w-7xl space-y-6">
        <AdminHeader
          titulo="Voluntários"
          descricao="Acompanhe, selecione e entre em contato com os voluntários cadastrados na Hot Dogueres."
          usuario={usuario}
        />

        {error && (
          <div className="rounded-2xl bg-red-100 p-4 text-center font-bold text-red-700">
            {error}
          </div>
        )}

        <section className="grid grid-cols-2 gap-4 md:grid-cols-5">
          <PainelCard icone={<Users />} titulo="Total" valor={resumo.total} tema="blue" />
          <PainelCard icone={<CheckCircle />} titulo="Ativos" valor={resumo.ativos} tema="green" />
          <PainelCard icone={<UserCheck />} titulo="Selecionados" valor={resumo.selecionados} tema="emerald" />
          <PainelCard icone={<Loader2 />} titulo="Em análise" valor={resumo.emAnalise} tema="yellow" />
          <PainelCard icone={<UserX />} titulo="Inativos" valor={resumo.inativos} tema="gray" className="col-span-2 md:col-span-1" />
        </section>
        
        {/* Filtros: A lógica permanece, mas agora eles controlam o estado do hook */}
        <section className="rounded-[2rem] bg-white p-6 shadow-xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-end">
            <div className="flex-1">
              <label className="mb-2 block text-sm font-black text-gray-700">Buscar voluntário</label>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <input type="text" placeholder="Nome, e-mail, cidade ou habilidade..." value={busca} onChange={(e) => setBusca(e.target.value)}
                  className="w-full rounded-full border-2 border-gray-200 py-3 pl-12 pr-4 text-sm font-bold text-gray-900 focus:border-red-500 focus:outline-none" />
              </div>
            </div>
            <div className="md:w-64">
              <label className="mb-2 block text-sm font-black text-gray-700">Status</label>
              <div className="relative">
                <Filter className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <select value={statusFiltro} onChange={(e) => setStatusFiltro(e.target.value)}
                  className="w-full appearance-none rounded-full border-2 border-gray-200 bg-white py-3 pl-12 pr-4 text-sm font-bold text-gray-900 focus:border-red-500 focus:outline-none">
                  <option value="todos">Todos</option>
                  <option value="ativo">Ativo</option>
                  <option value="selecionado">Selecionado</option>
                  <option value="em-analise">Em análise</option>
                  <option value="inativo">Inativo</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* Lista: Agora mapeia 'voluntarios' diretamente */}
        <section className="rounded-[2rem] bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <h2 className="text-xl font-black text-gray-950">Lista de Voluntários</h2>
                    {loading && <Loader2 className="h-5 w-5 animate-spin text-red-600" />}
                </div>
                <span className="rounded-full bg-red-100 px-4 py-2 text-sm font-black text-red-700">
                    {voluntarios.length} encontrado{voluntarios.length !== 1 ? "s" : ""}
                </span>
            </div>
            {voluntarios.length === 0 && !loading ? (
                <div className="rounded-2xl bg-gray-50 p-8 text-center"><p className="font-bold text-gray-600">Nenhum voluntário encontrado.</p></div>
            ) : (
                <div className="space-y-4">
                    {voluntarios.map((voluntario) => (
                        <div key={voluntario.id} className="rounded-2xl border-2 border-gray-100 p-5 transition hover:border-red-200 hover:shadow-md">
                            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                                <div className="flex-1 space-y-2">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h3 className="text-lg font-black text-gray-950">{voluntario.nome}</h3>
                                        <StatusBadge status={voluntario.status} />
                                    </div>
                                    <div className="flex flex-wrap gap-3 text-sm font-bold text-gray-600">
                                        <a href={`mailto:${voluntario.email}`} className="flex items-center gap-1 text-red-700 hover:underline"><Mail size={14} />{voluntario.email}</a>
                                        <a href={`https://wa.me/${voluntario.telefone.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-green-600 hover:underline"><Phone size={14} />{voluntario.telefone}</a>
                                        <span className="flex items-center gap-1"><MapPin size={14} />{voluntario.cidade}</span>
                                        {voluntario.data_nascimento && <span className="flex items-center gap-1"><Calendar size={14} />{formatarData(voluntario.data_nascimento)}</span>}
                                    </div>
                                    {(voluntario.habilidades || voluntario.disponibilidade) && (
                                        <div className="space-y-1 text-sm"><p className="text-gray-700"><span className="font-black">Habilidades:</span> {voluntario.habilidades}</p><p className="text-gray-700"><span className="font-black">Disponibilidade:</span> {voluntario.disponibilidade}</p></div>
                                    )}
                                    {voluntario.mensagem && <p className="text-sm italic text-gray-600">&quot;{voluntario.mensagem}&quot;</p>}
                                    <p className="text-xs font-bold text-gray-400">Cadastrado em {formatarData(voluntario.created_at)}</p>
                                </div>
                                <div className="flex flex-wrap gap-2 md:flex-col">
                                    <button onClick={() => atualizarStatus(voluntario.id, "selecionado")} disabled={voluntario.status === "selecionado"} className="flex items-center justify-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-black text-green-700 transition hover:bg-green-200 disabled:opacity-50"><UserCheck size={14} />Selecionar</button>
                                    <button onClick={() => atualizarStatus(voluntario.id, "em-analise")} disabled={voluntario.status === "em-analise"} className="flex items-center justify-center gap-2 rounded-full bg-yellow-100 px-4 py-2 text-sm font-black text-yellow-700 transition hover:bg-yellow-200 disabled:opacity-50">Em análise</button>
                                    <button onClick={() => atualizarStatus(voluntario.id, "inativo")} disabled={voluntario.status === "inativo"} className="flex items-center justify-center gap-2 rounded-full bg-red-100 px-4 py-2 text-sm font-black text-red-700 transition hover:bg-red-200 disabled:opacity-50"><UserX size={14} />Inativar</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </section>

        {/* Tabela de ativos para impressão (sem alterações na lógica) */}
        <section className="rounded-[2rem] bg-white p-6 shadow-xl">
            <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-xl font-black text-gray-950">Voluntários Ativos para Impressão</h2>
                    <p className="text-sm font-bold text-gray-500">{voluntariosAtivos.length} voluntários</p>
                </div>
                <button onClick={imprimirListaAtivos} disabled={voluntariosAtivos.length === 0} className="flex items-center justify-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm font-black text-white transition hover:bg-red-700 disabled:opacity-50"><Printer size={16} />Imprimir lista</button>
            </div>
            {voluntariosAtivos.length > 0 && (
                <div id="lista-ativos-impressao" className="hidden">
                    <table>
                        <thead><tr><th>Nome</th><th>E-mail</th><th>Telefone</th><th>Cidade</th><th>Nascimento</th><th>Disponibilidade</th><th>Habilidades</th></tr></thead>
                        <tbody>{voluntariosAtivos.map(v => (<tr key={`print-${v.id}`}><td>{v.nome}</td><td>{v.email}</td><td>{v.telefone}</td><td>{v.cidade}</td><td>{formatarData(v.data_nascimento)}</td><td>{v.disponibilidade || "—"}</td><td>{v.habilidades || "—"}</td></tr>))}</tbody>
                    </table>
                </div>
            )}
        </section>
      </div>
    </main>
  );
}
