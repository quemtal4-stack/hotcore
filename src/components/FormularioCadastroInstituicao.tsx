// Em: src/components/FormularioCadastroInstituicao.tsx (VERSÃO FINAL E CORRIGIDA)

"use client";

import { FormEvent, useState, ChangeEvent } from "react";
import { formatarTelefone, validarEmail, limparNumero } from "@/lib/formatters";
import ActionButton from "./ActionButton";

const estadoInicial = {
  nomeInstituicao: "",
  cnpj: "",
  nomeResponsavel: "",
  email: "",
  telefone: "",
  tipo: "",
  caes: "0",
  gatos: "0",
  principaisItens: "",
  descricao: "",
};

export default function FormularioCadastroInstituicao() {
  const [dados, setDados] = useState(estadoInicial);
  const [status, setStatus] = useState<"idle" | "enviando" | "sucesso" | "erro">("idle");
  const [mensagemErro, setMensagemErro] = useState("");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setDados((prev) => ({
      ...prev,
      [name]: name === "telefone" ? formatarTelefone(value) : value,
    }));
  };

  const validarFormulario = (): string | null => {
    if (dados.nomeInstituicao.trim().length < 3) return "O nome da instituição é obrigatório.";
    if (dados.cnpj.trim().length < 14) return "O CNPJ é obrigatório e deve ser válido.";
    if (!validarEmail(dados.email)) return "O e-mail informado é inválido.";
    if (!dados.tipo) return "Selecione o tipo de público atendido.";
    if (dados.tipo === 'ANIMAIS' && Number(dados.caes) === 0 && Number(dados.gatos) === 0) return "Informe o número de cães e/ou gatos.";
    return null;
  };

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "enviando") return;

    setMensagemErro("");
    const erro = validarFormulario();
    if (erro) {
      setMensagemErro(erro);
      setStatus("erro");
      return;
    }

    setStatus("enviando");
    const dadosParaApi = {
      ...dados,
      telefone: limparNumero(dados.telefone),
      caes: Number(dados.caes) || 0,
      gatos: Number(dados.gatos) || 0,
    };
    console.log("DADOS A SEREM ENVIADOS:", dadosParaApi);

    setTimeout(() => {
        console.log("Simulação de API bem-sucedida!");
        setStatus("sucesso");
    }, 2000);
  }

  if (status === "sucesso") {
    return (
      <div className="rounded-lg border border-green-200 bg-green-50 p-8 text-center">
        <h3 className="text-2xl font-bold text-green-800">🎉 Cadastro Recebido!</h3>
        <p className="mt-3 text-gray-700">As informações da sua instituição foram registradas em nosso banco de dados. Entraremos em contato para o ciclo de doações de Dezembro. Obrigado!</p>
      </div>
    );
  }

  return (
    <div>
        {/* AVISO DE GESTÃO DE EXPECTATIVA */}
        <div className="mb-8 rounded-lg border-2 border-orange-400 bg-orange-50 p-4">
            <h4 className="font-bold text-orange-800">ATENÇÃO: CADASTRO PARA DOAÇÕES DE DEZEMBRO</h4>
            <p className="mt-2 text-sm text-orange-700">
                Este formulário é para o nosso ciclo de doações que ocorrerá **após 10 de dezembro**, com os recursos dos eventos. Agradecemos a compreensão.
            </p>
        </div>

        <form onSubmit={handleSubmit} className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* ... (campos de nome, cnpj, responsável, email, telefone - sem alterações) ... */}
                <div className="sm:col-span-2">
                  <label htmlFor="nomeInstituicao" className="block text-sm font-medium text-gray-700">Nome da Instituição / ONG</label>
                  <input type="text" name="nomeInstituicao" id="nomeInstituicao" value={dados.nomeInstituicao} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"/>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="cnpj" className="block text-sm font-medium text-gray-700">CNPJ</label>
                  <input type="text" name="cnpj" id="cnpj" value={dados.cnpj} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"/>
                </div>
                 <div>
                    <label htmlFor="nomeResponsavel" className="block text-sm font-medium text-gray-700">Nome do Responsável</label>
                    <input type="text" name="nomeResponsavel" id="nomeResponsavel" value={dados.nomeResponsavel} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"/>
                </div>
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">E-mail de Contato</label>
                    <input type="email" name="email" id="email" value={dados.email} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"/>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="telefone" className="block text-sm font-medium text-gray-700">Telefone / WhatsApp</label>
                  <input type="tel" name="telefone" id="telefone" value={dados.telefone} onChange={handleChange} placeholder="(99) 99999-9999" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"/>
                </div>

                <hr className="sm:col-span-2 my-2"/>

                <div className="sm:col-span-2">
                    <label htmlFor="tipo" className="block text-sm font-medium text-gray-700">Público Atendido</label>
                    <select id="tipo" name="tipo" value={dados.tipo} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500">
                        <option value="">Selecione...</option>
                        <option value="PESSOAS">Pessoas</option>
                        <option value="ANIMAIS">Animais</option>
                    </select>
                </div>

                {/* Campos condicionais baseados no tipo */}
                {dados.tipo === 'ANIMAIS' && (
                    <>
                        <div>
                            <label htmlFor="caes" className="block text-sm font-medium text-gray-700">Nº de Cães Atendidos</label>
                            <input type="number" name="caes" id="caes" value={dados.caes} onChange={handleChange} min="0" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"/>
                        </div>
                        <div>
                            <label htmlFor="gatos" className="block text-sm font-medium text-gray-700">Nº de Gatos Atendidos</label>
                            <input type="number" name="gatos" id="gatos" value={dados.gatos} onChange={handleChange} min="0" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"/>
                        </div>
                    </>
                )}

                <div className="sm:col-span-2">
                    <label htmlFor="principaisItens" className="block text-sm font-medium text-gray-700">
                        {dados.tipo === 'ANIMAIS' ? 'Tipo de Ração Necessária' : 'Principais Itens da Cesta Básica'}
                    </label>
                    <textarea name="principaisItens" id="principaisItens" value={dados.principaisItens} onChange={handleChange} rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                    placeholder={dados.tipo === 'ANIMAIS' ? "Ex: Ração para cães filhotes, ração para gatos idosos, etc." : "Ex: Arroz (10kg/dia), Feijão (5kg/dia), Leite (20L/semana), etc."}
                    />
                </div>
            </div>

            {status === "erro" && (
                <div className="mt-6 rounded-md bg-red-50 p-4"><p className="text-sm font-medium text-red-800">{mensagemErro}</p></div>
            )}
            <div className="mt-8 flex justify-end">
                <ActionButton type="submit" loading={status === "enviando"} className="w-full sm:w-auto">
                    Enviar Cadastro
                </ActionButton>
            </div>
        </form>
    </div>
  );
}
