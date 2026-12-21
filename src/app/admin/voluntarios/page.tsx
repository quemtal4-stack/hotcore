"use client";

import { useEffect, useState } from "react";
import { AdminHeader } from "@/app/admin/AdminHeader";
import { useAdminAuth } from "@/hooks/useAdminAuth";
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
  UserPlus,
  CheckCircle,
} from "lucide-react";

type Voluntario = {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  cidade: string;
  data_nascimento?: string | null;
  disponibilidade?: string | null;
  habilidades?: string | null;
  mensagem?: string | null;
  status: string;
  created_at: string;
  inscricoes_count?: number;
};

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
  const total = voluntarios.length;
  const ativos = voluntarios.filter((v) => v.status === "ativo").length;
  const selecionados = voluntarios.filter((v) => v.status === "selecionado").length;
  const emAnalise = voluntarios.filter((v) => v.status === "em-analise").length;
  const inativos = voluntarios.filter((v) => v.status === "inativo").length;

  return {
    total,
    ativos,
    selecionados,
    emAnalise,
    inativos,
  };
}

export default function VoluntariosAdminPage() {
  const { usuario, carregando: carregandoAuth } = useAdminAuth();
  const [voluntarios, setVoluntarios] = useState<Voluntario[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [busca, setBusca] = useState("");
  const [statusFiltro, setStatusFiltro] = useState<string>("todos");

  async function buscarVoluntarios() {
    try {
      setCarregando(true);
      setErro(null);

      const response = await fetch("/api/admin/voluntarios");

      if (!response.ok) {
        throw new Error("Erro ao carregar voluntários");
      }

      const data = await response.json();
      setVoluntarios(data.voluntarios || []);
    } catch (error) {
      console.error("Erro ao buscar voluntários:", error);
      setErro("Não foi possível carregar a lista de voluntários.");
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    if (!carregandoAuth) {
      buscarVoluntarios();
    }
  }, [carregandoAuth]);

  async function atualizarStatus(id: string, novoStatus: string) {
    try {
      const response = await fetch(`/api/admin/voluntarios/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: novoStatus }),
      });

      if (!response.ok) {
        throw new Error("Erro ao atualizar status");
      }

      setVoluntarios((anteriores) =>
        anteriores.map((voluntario) =>
          voluntario.id === id
            ? { ...voluntario, status: novoStatus }
            : voluntario,
        ),
      );
    } catch (error) {
      console.error("Erro ao atualizar status:", error);
      alert("Não foi possível atualizar o status do voluntário.");
    }
  }

  function imprimirListaAtivos() {
    const conteudo = document.getElementById("lista-ativos-impressao");

    if (!conteudo) return;

    const janela = window.open("", "_blank", "width=800,height=600");

    if (!janela) {
      alert("Permita pop-ups para imprimir a lista de voluntários ativos.");
      return;
    }

    janela.document.write(`
      <html>
        <head>
          <title>Voluntários Ativos - Hot Dogueres</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 24px; color: #1f2937; }
            h1 { font-size: 20px; margin-bottom: 16px; }
            table { width: 100%; border-collapse: collapse; font-size: 13px; }
            th, td { border: 1px solid #d1d5db; padding: 8px; text-align: left; }
            th { background: #f3f4f6; font-weight: bold; }
            tr:nth-child(even) { background: #f9fafb; }
          </style>
        </head>
        <body>
          <h1>Lista de Voluntários Ativos - Hot Dogueres</h1>
          ${conteudo.innerHTML}
          <script>window.onload = () => { window.print(); setTimeout(() => window.close(), 500); };</script>
        </body>
      </html>
    `);

    janela.document.close();
    janela.focus();
  }

  const voluntariosFiltrados = voluntarios.filter((voluntario) => {
    const termoBusca = busca.toLowerCase();
    const correspondeBusca =
      voluntario.nome.toLowerCase().includes(termoBusca) ||
      voluntario.email.toLowerCase().includes(termoBusca) ||
      voluntario.cidade.toLowerCase().includes(termoBusca) ||
      (voluntario.habilidades || "").toLowerCase().includes(termoBusca);

    const correspondeStatus =
      statusFiltro === "todos" || voluntario.status === statusFiltro;

    return correspondeBusca && correspondeStatus;
  });

  const voluntariosAtivos = voluntarios.filter((v) => v.status === "ativo");
  const resumo = contarPorStatus(voluntarios);

  if (carregandoAuth || carregando) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-amber-50">
        <div className="flex flex-col items-center gap-3 text-red-700">
          <Loader2 className="h-10 w-10 animate-spin" />
          <p className="font-black">Carregando voluntários...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-amber-50 px-4 py-6 md:px-8 md:py-10">
      <div className="mx-auto max-w-7xl space-y-6">
        <AdminHeader
          titulo="Voluntários"
          descricao="Acompanhe, selecione e entre em contato com os voluntários cadastrados na Hot Dogueres."
          usuario={usuario}
        />

        {erro && (
          <div className="rounded-2xl bg-red-100 p-4 text-center font-bold text-red-700">
            {erro}
          </div>
        )}

        {/* Painel de contadores */}
        <section className="grid grid-cols-2 gap-4 md:grid-cols-5">
          <PainelCard
            icone={<Users className="h-6 w-6 text-blue-600" />}
            titulo="Total"
            valor={resumo.total}
            cor="bg-blue-100"
          />
          <PainelCard
            icone={<CheckCircle className="h-6 w-6 text-green-600" />}
            titulo="Ativos"
            valor={resumo.ativos}
            cor="bg-green-100"
          />
          <PainelCard
            icone={<UserCheck className="h-6 w-6 text-emerald-600" />}
            titulo="Selecionados"
            valor={resumo.selecionados}
            cor="bg-emerald-100"
          />
          <PainelCard
            icone={<Loader2 className="h-6 w-6 text-yellow-600" />}
            titulo="Em análise"
            valor={resumo.emAnalise}
            cor="bg-yellow-100"
          />
          <PainelCard
            icone={<UserX className="h-6 w-6 text-gray-600" />}
            titulo="Inativos"
            valor={resumo.inativos}
            cor="bg-gray-200"
            className="col-span-2 md:col-span-1"
          />
        </section>

        {/* Filtros */}
        <section className="rounded-[2rem] bg-white p-6 shadow-xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-end">
            <div className="flex-1">
              <label className="mb-2 block text-sm font-black text-gray-700">
                Buscar voluntário
              </label>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Nome, e-mail, cidade ou habilidade..."
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                  className="w-full rounded-full border-2 border-gray-200 py-3 pl-12 pr-4 text-sm font-bold text-gray-900 focus:border-red-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="md:w-64">
              <label className="mb-2 block text-sm font-black text-gray-700">
                Status
              </label>
              <div className="relative">
                <Filter className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <select
                  value={statusFiltro}
                  onChange={(e) => setStatusFiltro(e.target.value)}
                  className="w-full appearance-none rounded-full border-2 border-gray-200 bg-white py-3 pl-12 pr-4 text-sm font-bold text-gray-900 focus:border-red-500 focus:outline-none"
                >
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

        {/* Lista */}
        <section className="rounded-[2rem] bg-white p-6 shadow-xl">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-black text-gray-950">
              Lista de Voluntários
            </h2>
            <span className="rounded-full bg-red-100 px-4 py-2 text-sm font-black text-red-700">
              {voluntariosFiltrados.length} encontrado
              {voluntariosFiltrados.length !== 1 ? "s" : ""}
            </span>
          </div>

          {voluntariosFiltrados.length === 0 ? (
            <div className="rounded-2xl bg-gray-50 p-8 text-center">
              <p className="font-bold text-gray-600">
                Nenhum voluntário encontrado.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {voluntariosFiltrados.map((voluntario) => (
                <div
                  key={voluntario.id}
                  className="rounded-2xl border-2 border-gray-100 p-5 transition hover:border-red-200 hover:shadow-md"
                >
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div className="flex-1 space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-black text-gray-950">
                          {voluntario.nome}
                        </h3>
                        <StatusBadge status={voluntario.status} />
                      </div>

                      <div className="flex flex-wrap gap-3 text-sm font-bold text-gray-600">
                        <a
                          href={`mailto:${voluntario.email}`}
                          className="flex items-center gap-1 text-red-700 hover:underline"
                        >
                          <Mail size={14} />
                          {voluntario.email}
                        </a>
                        <a
                          href={`https://wa.me/${voluntario.telefone.replace(/\D/g, "")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-green-600 hover:underline"
                        >
                          <Phone size={14} />
                          {voluntario.telefone}
                        </a>
                        <span className="flex items-center gap-1">
                          <MapPin size={14} />
                          {voluntario.cidade}
                        </span>
                        {voluntario.data_nascimento && (
                          <span className="flex items-center gap-1">
                            <Calendar size={14} />
                            {formatarData(voluntario.data_nascimento)}
                          </span>
                        )}
                      </div>

                      {(voluntario.habilidades || voluntario.disponibilidade) && (
                        <div className="space-y-1 text-sm">
                          {voluntario.habilidades && (
                            <p className="text-gray-700">
                              <span className="font-black">Habilidades:</span>{" "}
                              {voluntario.habilidades}
                            </p>
                          )}
                          {voluntario.disponibilidade && (
                            <p className="text-gray-700">
                              <span className="font-black">Disponibilidade:</span>{" "}
                              {voluntario.disponibilidade}
                            </p>
                          )}
                        </div>
                      )}

                      {voluntario.mensagem && (
                        <p className="text-sm italic text-gray-600">
                          &quot;{voluntario.mensagem}&quot;
                        </p>
                      )}

                      <p className="text-xs font-bold text-gray-400">
                        Cadastrado em{" "}
                        {formatarData(voluntario.created_at)}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 md:flex-col">
                      <button
                        onClick={() =>
                          atualizarStatus(voluntario.id, "selecionado")
                        }
                        disabled={voluntario.status === "selecionado"}
                        className="flex items-center justify-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-black text-green-700 transition hover:bg-green-200 disabled:opacity-50"
                      >
                        <UserCheck size={14} />
                        Selecionar
                      </button>
                      <button
                        onClick={() =>
                          atualizarStatus(voluntario.id, "em-analise")
                        }
                        disabled={voluntario.status === "em-analise"}
                        className="flex items-center justify-center gap-2 rounded-full bg-yellow-100 px-4 py-2 text-sm font-black text-yellow-700 transition hover:bg-yellow-200 disabled:opacity-50"
                      >
                        Em análise
                      </button>
                      <button
                        onClick={() => atualizarStatus(voluntario.id, "inativo")}
                        disabled={voluntario.status === "inativo"}
                        className="flex items-center justify-center gap-2 rounded-full bg-red-100 px-4 py-2 text-sm font-black text-red-700 transition hover:bg-red-200 disabled:opacity-50"
                      >
                        <UserX size={14} />
                        Inativar
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Tabela de ativos para impressão */}
        <section className="rounded-[2rem] bg-white p-6 shadow-xl">
          <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-black text-gray-950">
                Voluntários Ativos
              </h2>
              <p className="text-sm font-bold text-gray-500">
                Lista simplificada para impressão
              </p>
            </div>

            <button
              onClick={imprimirListaAtivos}
              disabled={voluntariosAtivos.length === 0}
              className="flex items-center justify-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm font-black text-white transition hover:bg-red-700 disabled:opacity-50"
            >
              <Printer size={16} />
              Imprimir lista
            </button>
          </div>

          {voluntariosAtivos.length === 0 ? (
            <div className="rounded-2xl bg-gray-50 p-8 text-center">
              <p className="font-bold text-gray-600">
                Nenhum voluntário ativo no momento.
              </p>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto rounded-2xl border-2 border-gray-100">
                <table className="w-full text-left text-sm">
                  <thead className="bg-gray-50 text-xs font-black uppercase text-gray-500">
                    <tr>
                      <th className="px-4 py-3">Nome</th>
                      <th className="px-4 py-3">E-mail</th>
                      <th className="px-4 py-3">Telefone</th>
                      <th className="px-4 py-3">Cidade</th>
                      <th className="px-4 py-3">Nascimento</th>
                      <th className="px-4 py-3">Disponibilidade</th>
                      <th className="px-4 py-3">Habilidades</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {voluntariosAtivos.map((voluntario) => (
                      <tr key={voluntario.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 font-black text-gray-950">
                          {voluntario.nome}
                        </td>
                        <td className="px-4 py-3 text-gray-600">
                          {voluntario.email}
                        </td>
                        <td className="px-4 py-3 text-gray-600">
                          {voluntario.telefone}
                        </td>
                        <td className="px-4 py-3 text-gray-600">
                          {voluntario.cidade}
                        </td>
                        <td className="px-4 py-3 text-gray-600">
                          {formatarData(voluntario.data_nascimento)}
                        </td>
                        <td className="px-4 py-3 text-gray-600">
                          {voluntario.disponibilidade || "—"}
                        </td>
                        <td className="px-4 py-3 text-gray-600">
                          {voluntario.habilidades || "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Tabela oculta para impressão */}
              <div id="lista-ativos-impressao" className="hidden">
                <table>
                  <thead>
                    <tr>
                      <th>Nome</th>
                      <th>E-mail</th>
                      <th>Telefone</th>
                      <th>Cidade</th>
                      <th>Nascimento</th>
                      <th>Disponibilidade</th>
                      <th>Habilidades</th>
                    </tr>
                  </thead>
                  <tbody>
                    {voluntariosAtivos.map((voluntario) => (
                      <tr key={`print-${voluntario.id}`}>
                        <td>{voluntario.nome}</td>
                        <td>{voluntario.email}</td>
                        <td>{voluntario.telefone}</td>
                        <td>{voluntario.cidade}</td>
                        <td>{formatarData(voluntario.data_nascimento)}</td>
                        <td>{voluntario.disponibilidade || "—"}</td>
                        <td>{voluntario.habilidades || "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </section>
      </div>
    </main>
  );
}

function StatusBadge({ status }: { status: string }) {
  const cores: Record<string, string> = {
    ativo: "bg-blue-100 text-blue-700",
    selecionado: "bg-green-100 text-green-700",
    "em-analise": "bg-yellow-100 text-yellow-700",
    inativo: "bg-gray-200 text-gray-600",
  };

  const labels: Record<string, string> = {
    ativo: "Ativo",
    selecionado: "Selecionado",
    "em-analise": "Em análise",
    inativo: "Inativo",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-black ${cores[status] || "bg-gray-100 text-gray-700"}`}
    >
      {labels[status] || status}
    </span>
  );
}

function PainelCard({
  icone,
  titulo,
  valor,
  cor,
  className,
}: {
  icone: React.ReactNode;
  titulo: string;
  valor: number;
  cor: string;
  className?: string;
}) {
  return (
    <div
      className={`rounded-[2rem] ${cor} p-5 shadow-sm ${className || ""}`}
    >
      <div className="flex items-center gap-3">
        {icone}
        <div>
          <p className="text-xs font-black uppercase text-gray-700">{titulo}</p>
          <p className="text-2xl font-black text-gray-950">{valor}</p>
        </div>
      </div>
    </div>
  );
}
