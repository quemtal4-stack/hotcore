// Em: src/hooks/useCotasParcerias.ts
"use client";

import { useState, useMemo, useCallback } from "react";
import { cotasIniciais } from "@/config/parcerias";
import type { CotaParceria, ModalidadeParceria, OpcaoPermuta } from "@/types/parcerias";

const gerarId = (nome: string) => nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const estadoInicialForm = {
  nome: "",
  modalidade: "cota_fixa" as ModalidadeParceria,
  opcaoPermuta: "agua" as OpcaoPermuta,
  valorReferencia: "10000",
  valorEditavel: false,
  descricao: "",
};

export function useCotasParcerias() {
  const [cotas, setCotas] = useState<CotaParceria[]>(cotasIniciais);
  const [formState, setFormState] = useState(estadoInicialForm);

  const mostraOpcoesPermuta = useMemo(() => 
    formState.modalidade === "permuta_anual" || formState.modalidade === "permuta_grande_evento", 
  [formState.modalidade]);

  const valorNumerico = useMemo(() => {
    const valor = Number(formState.valorReferencia.replace(/\./g, "").replace(",", ".").replace(/[^\d.]/g, ""));
    return Number.isFinite(valor) ? valor : 0;
  }, [formState.valorReferencia]);

  const handleFormChange = useCallback((field: keyof typeof formState, value: any) => {
    setFormState(prev => {
      const newState = { ...prev, [field]: value };
      if (field === "modalidade") {
        newState.valorEditavel = value !== "cota_fixa";
        newState.valorReferencia = value === "cota_fixa" ? "10000" : "0";
      }
      return newState;
    });
  }, []);

  const preencherFormulario = useCallback((modelo: Partial<typeof formState>) => {
    setFormState(prev => ({ ...prev, ...estadoInicialForm, ...modelo }));
  }, []);

  const limparFormulario = useCallback(() => {
    setFormState(estadoInicialForm);
  }, []);

  const adicionarCota = useCallback(() => {
    if (!formState.nome.trim()) {
      alert("Informe o nome da cota ou permuta.");
      return;
    }
    const novaCota: CotaParceria = {
      id: `${gerarId(formState.nome)}-${Date.now()}`,
      nome: formState.nome.trim(),
      modalidade: formState.modalidade,
      opcaoPermuta: mostraOpcoesPermuta ? formState.opcaoPermuta : undefined,
      valorReferencia: valorNumerico,
      valorEditavel: formState.valorEditavel,
      descricao: formState.descricao.trim() || "Modalidade de parceria cadastrada.",
      ativa: true,
    };
    setCotas(atuais => [novaCota, ...atuais]);
    limparFormulario();
  }, [formState, mostraOpcoesPermuta, valorNumerico, limparFormulario]);

  const alternarStatus = useCallback((id: string) => {
    setCotas(atuais => atuais.map(c => c.id === id ? { ...c, ativa: !c.ativa } : c));
  }, []);

  const removerCota = useCallback((id: string) => {
    if (window.confirm("Deseja remover esta modalidade?")) {
      setCotas(atuais => atuais.filter(c => c.id !== id));
    }
  }, []);

  return {
    cotas,
    formState,
    mostraOpcoesPermuta,
    valorNumerico,
    handleFormChange,
    preencherFormulario,
    adicionarCota,
    limparFormulario,
    alternarStatus,
    removerCota,
  };
}
