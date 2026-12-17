"use client";

import { FormEvent, useState } from "react";

interface FormularioVoluntarioProps {
  eventoId?: string;
  eventoNome?: string;
  onSucesso?: () => void;
}

function limparNumero(valor: string) {
  return valor.replace(/\D/g, "");
}

function formatarTelefone(valor: string) {
  const limpo = limparNumero(valor).slice(0, 11);

  if (limpo.length <= 10) {
    return limpo
      .replace(/^(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{4})(\d)/, "$1-$2");
  }

  return limpo
    .replace(/^(\d{2})(\d)/, "($1) $2")
    .replace(/(\d{5})(\d)/, "$1-$2");
}

function validarEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export default function FormularioVoluntario({
  eventoId,
  eventoNome,
  onSucesso,
}: FormularioVoluntarioProps) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [cidade, setCidade] = useState("");
  const [areaInteresse, setAreaInteresse] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [sucesso, setSucesso] = useState(false);

  async function enviar(event: FormEvent) {
    event.preventDefault();

    if (enviando) return;
    setErro("");

    const nomeLimpo = nome.trim();
    const emailLimpo = email.trim().toLowerCase();
    const telefoneLimpo = limparNumero(telefone);
    const cidadeLimpa = cidade.trim();

    if (nomeLimpo.length < 3) {
      setErro("Informe seu nome completo.");
      return;
    }

    if (!validarEmail(emailLimpo)) {
      setErro("Informe um e-mail válido.");
      return;
    }

    if (telefoneLimpo.length < 10) {
      setErro("Informe um telefone/WhatsApp válido com DDD.");
      return;
    }

    if (cidadeLimpa.length < 2) {
      setErro("Informe sua cidade/estado.");
      return;
    }

    setEnviando(true);

    try {
      const resposta = await fetch("/api/voluntarios/cadastro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: nomeLimpo,
          email: emailLimpo,
          telefone: telefoneLimpo,
          cidade: cidadeLimpa,
          areaInteresse,
          mensagem: mensagem.trim(),
          eventoId: eventoId || null,
        }),
      });

      const resultado = await resposta.json();

      if (!resposta.ok || resultado?.ok === false) {
        throw new Error(resultado?.erro || `Erro HTTP ${resposta.status}`);
      }

      setSucesso(true);
      onSucesso?.();

      setNome("");
      setEmail("");
      setTelefone("");
      setCidade("");
      setAreaInteresse("");
      setMensagem("");
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : "Não foi possível concluir o cadastro.",
      );
    } finally {
      setEnviando(false);
    }
  }

  if (sucesso) {
    return (
      <div className="rounded-3xl border border-[#D8E6D7] bg-[#F1F7EF] p-6 text-center shadow-sm">
        <p className="text-4xl">🎉</p>
        <h3 className="mt-4 text-xl font-black text-[#2D2A26]">
          Cadastro recebido!
        </h3>
        <p className="mt-2 text-sm font-bold leading-relaxed text-[#625B52]">
          {eventoNome
            ? `Sua inscrição no evento "${eventoNome}" foi confirmada. A equipe Hot Dogueres entrará em contato.`
            : "Seu cadastro como voluntário foi recebido. A equipe Hot Dogueres entrará em contato com novas oportunidades."}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={enviar} className="space-y-4">
      {eventoNome && (
        <div className="rounded-2xl bg-[#FCEBB6] px-4 py-3 text-center">
          <p className="text-xs font-black uppercase tracking-wide text-[#7A4B16]">
            Inscrição no evento
          </p>
          <p className="mt-1 text-sm font-black text-[#2D2A26]">{eventoNome}</p>
        </div>
      )}

      <div>
        <label className="text-xs font-black uppercase tracking-wide text-[#83796C]">
          Nome completo
        </label>
        <input
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Digite seu nome completo"
          className="mt-2 w-full rounded-2xl border border-[#E9DDC9] bg-white px-4 py-3 text-[#2D2A26] outline-none focus:border-[#47764C]"
        />
      </div>

      <div>
        <label className="text-xs font-black uppercase tracking-wide text-[#83796C]">
          E-mail
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="seuemail@exemplo.com"
          className="mt-2 w-full rounded-2xl border border-[#E9DDC9] bg-white px-4 py-3 text-[#2D2A26] outline-none focus:border-[#47764C]"
        />
      </div>

      <div>
        <label className="text-xs font-black uppercase tracking-wide text-[#83796C]">
          Telefone / WhatsApp
        </label>
        <input
          type="tel"
          value={telefone}
          onChange={(e) => setTelefone(formatarTelefone(e.target.value))}
          placeholder="(79) 99999-9999"
          className="mt-2 w-full rounded-2xl border border-[#E9DDC9] bg-white px-4 py-3 text-[#2D2A26] outline-none focus:border-[#47764C]"
        />
      </div>

      <div>
        <label className="text-xs font-black uppercase tracking-wide text-[#83796C]">
          Cidade / Estado
        </label>
        <input
          type="text"
          value={cidade}
          onChange={(e) => setCidade(e.target.value)}
          placeholder="Aracaju/SE"
          className="mt-2 w-full rounded-2xl border border-[#E9DDC9] bg-white px-4 py-3 text-[#2D2A26] outline-none focus:border-[#47764C]"
        />
      </div>

      <div>
        <label className="text-xs font-black uppercase tracking-wide text-[#83796C]">
          Área de interesse
        </label>
        <select
          value={areaInteresse}
          onChange={(e) => setAreaInteresse(e.target.value)}
          className="mt-2 w-full rounded-2xl border border-[#E9DDC9] bg-white px-4 py-3 text-[#2D2A26] outline-none focus:border-[#47764C]"
        >
          <option value="">Escolha uma área</option>
          <option value="acolhimento">Acolhimento e orientação</option>
          <option value="alimentacao">Distribuição de alimentos</option>
          <option value="racao">Cuidado animal / ração</option>
          <option value="logistica">Logística e transporte</option>
          <option value="comunicacao">Comunicação e mídia</option>
          <option value="eventos">Organização de eventos</option>
          <option value="outros">Outros</option>
        </select>
      </div>

      <div>
        <label className="text-xs font-black uppercase tracking-wide text-[#83796C]">
          Mensagem (opcional)
        </label>
        <textarea
          value={mensagem}
          onChange={(e) => setMensagem(e.target.value)}
          placeholder="Conte um pouco sobre você, disponibilidade ou experiência"
          rows={3}
          className="mt-2 w-full resize-none rounded-2xl border border-[#E9DDC9] bg-white px-4 py-3 text-[#2D2A26] outline-none focus:border-[#47764C]"
        />
      </div>

      {erro && (
        <div className="rounded-2xl bg-red-50 p-3 text-sm font-bold text-red-600">
          {erro}
        </div>
      )}

      <button
        type="submit"
        disabled={enviando}
        className="w-full rounded-full bg-[#47764C] px-6 py-3.5 text-sm font-black uppercase tracking-wide text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#365D3A] disabled:cursor-not-allowed disabled:bg-gray-400"
      >
        {enviando ? "Enviando..." : eventoNome ? "Confirmar inscrição" : "Quero ser voluntário"}
      </button>
    </form>
  );
}
