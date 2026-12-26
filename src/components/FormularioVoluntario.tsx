// Em: src/components/FormularioVoluntario.tsx (CÓDIGO ORIGINAL RESTAURADO)

"use client";

import { FormEvent, useState, ChangeEvent } from "react";
import { formatarTelefone, validarEmail, limparNumero } from "@/lib/formatters";

// Interfaces e Tipos
interface FormularioVoluntarioProps {
  eventoId?: string;
  eventoNome?: string;
  onSucesso?: () => void;
}

const initialFormState = {
  nome: "",
  email: "",
  telefone: "",
  cidade: "",
  areaInteresse: "",
  mensagem: "",
};

// Componente Principal
export default function FormularioVoluntario({
  eventoId,
  eventoNome,
  onSucesso,
}: FormularioVoluntarioProps) {
  // Estado unificado para o formulário e controle de UI
  const [dados, setDados] = useState(initialFormState);
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [sucesso, setSucesso] = useState(false);

  // Manipulador de mudança genérico
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setDados((prev) => ({
      ...prev,
      [name]: name === "telefone" ? formatarTelefone(value) : value,
    }));
  };

  // Lógica de validação separada
  const validarFormulario = () => {
    const { nome, email, telefone, cidade } = dados;

    if (nome.trim().length < 3) {
      return "Informe seu nome completo.";
    }
    if (!validarEmail(email.trim())) {
      return "Informe um e-mail válido.";
    }
    if (limparNumero(telefone).length < 10) {
      return "Informe um telefone/WhatsApp válido com DDD.";
    }
    if (cidade.trim().length < 2) {
      return "Informe sua cidade/estado.";
    }
    return null; // Sem erros
  };

  // Submissão do formulário
  async function enviar(event: FormEvent) {
    event.preventDefault();
    if (enviando) return;

    setErro("");
    const erroValidacao = validarFormulario();
    if (erroValidacao) {
      setErro(erroValidacao);
      return;
    }

    setEnviando(true);
    try {
      const resposta = await fetch("/api/voluntarios/cadastro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: dados.nome.trim(),
          email: dados.email.trim().toLowerCase(),
          telefone: limparNumero(dados.telefone),
          cidade: dados.cidade.trim(),
          areaInteresse: dados.areaInteresse,
          mensagem: dados.mensagem.trim(),
          eventoId: eventoId || null,
        }),
      });

      const resultado = await resposta.json();
      if (!resposta.ok || resultado?.ok === false) {
        throw new Error(resultado?.erro || `Erro HTTP ${resposta.status}`);
      }

      setSucesso(true);
      onSucesso?.();
      setDados(initialFormState); // Limpa o formulário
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

  // --- RENDERIZAÇÃO ---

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

      {/* Campos do Formulário */}
      <div>
        <label className="text-xs font-black uppercase tracking-wide text-[#83796C]">
          Nome completo
        </label>
        <input
          type="text"
          name="nome"
          value={dados.nome}
          onChange={handleChange}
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
          name="email"
          value={dados.email}
          onChange={handleChange}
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
          name="telefone"
          value={dados.telefone}
          onChange={handleChange}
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
          name="cidade"
          value={dados.cidade}
          onChange={handleChange}
          placeholder="Aracaju/SE"
          className="mt-2 w-full rounded-2xl border border-[#E9DDC9] bg-white px-4 py-3 text-[#2D2A26] outline-none focus:border-[#47764C]"
        />
      </div>

      <div>
        <label className="text-xs font-black uppercase tracking-wide text-[#83796C]">
          Área de interesse
        </label>
        <select
          name="areaInteresse"
          value={dados.areaInteresse}
          onChange={handleChange}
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
          name="mensagem"
          value={dados.mensagem}
          onChange={handleChange}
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
