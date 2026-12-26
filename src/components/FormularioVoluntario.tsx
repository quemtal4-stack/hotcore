// Em: src/components/FormularioCadastroInstituicao.tsx (Versão correta e limpa)

"use client";

// No futuro, importaremos aqui o useState, ActionButton, etc.

export default function FormularioCadastroInstituicao() {
  /* 
    Aqui, mais tarde, vamos adicionar os estados para controlar
    os campos do formulário (nome, cnpj, email...), o status
    de envio (enviando, sucesso, erro) e a função para 
    enviar os dados para a API.
  */

  // Por enquanto, retornamos apenas a estrutura visual com o aviso.
  return (
    <form className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
      <div className="space-y-6">
        <p className="text-center font-semibold text-gray-700">
          (Em breve: formulário de cadastro para instituições)
        </p>
      </div>
    </form>
  );
}
