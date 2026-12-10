import Link from "next/link";
import type { Metadata } from "next";
import { BotaoImprimirContrato } from "./_components/BotaoImprimirContrato";

export const metadata: Metadata = {
  title: "Contrato de Parceria Empresarial | Hot Dogueres",
  description:
    "Minuta operacional para impressão do contrato de parceria empresarial do Ecossistema Hot Dogueres.",
};

type ContratoParceiroPageProps = {
  searchParams?: Promise<{
    modalidade?: string | string[];
    valor?: string | string[];
  }>;
};

function pegarPrimeiroValor(valor?: string | string[]) {
  if (Array.isArray(valor)) {
    return valor[0];
  }

  return valor;
}

function formatarDataAtual() {
  return new Date().toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export default async function ContratoParceiroPage({
  searchParams,
}: ContratoParceiroPageProps) {
  const params = searchParams ? await searchParams : {};
  const modalidade =
    pegarPrimeiroValor(params.modalidade) || "Plano Mensal de Parceria";
  const valor = pegarPrimeiroValor(params.valor) || "R$ 10.000,00 por mês";

  return (
    <main className="min-h-screen bg-[#FFF8E7] px-4 py-8 text-slate-950 print:bg-white print:px-0 print:py-0">
      <style>
        {`
          @media print {
            @page {
              size: A4;
              margin: 18mm;
            }

            body {
              background: white !important;
            }

            .contrato-pagina {
              box-shadow: none !important;
              border: none !important;
              border-radius: 0 !important;
              max-width: none !important;
              padding: 0 !important;
            }

            .quebra-pagina {
              page-break-before: always;
            }
          }
        `}
      </style>

      <section className="mx-auto max-w-5xl">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between print:hidden">
          <Link
            href="/cadastro-parceiro"
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-black text-slate-800 shadow-sm transition hover:border-red-200 hover:text-red-700"
          >
            Voltar para cadastro
          </Link>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/parceiros-empresas"
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-black text-slate-800 shadow-sm transition hover:border-red-200 hover:text-red-700"
            >
              Ver programa
            </Link>

            <BotaoImprimirContrato />
          </div>
        </div>

        <article className="contrato-pagina rounded-[2rem] bg-white p-8 shadow-xl md:p-12">
          <header className="border-b border-slate-200 pb-6 text-center">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-red-700">
              Ecossistema Hot Dogueres
            </p>

            <h1 className="mt-3 text-3xl font-black uppercase leading-tight text-slate-950 md:text-4xl">
              Contrato de Parceria Empresarial
            </h1>

            <p className="mt-3 text-sm font-semibold text-slate-600">
              Minuta operacional para impressão, conferência e formalização.
            </p>
          </header>

          <section className="mt-8 space-y-5 text-sm leading-relaxed text-slate-800 md:text-base">
            <p>
              Pelo presente instrumento particular, de um lado, o{" "}
              <strong>Ecossistema Hot Dogueres</strong>, responsável pela
              organização de ações, projetos, eventos e campanhas solidárias, e,
              de outro lado, a empresa parceira identificada abaixo, resolvem
              firmar o presente contrato de parceria empresarial, conforme as
              condições a seguir.
            </p>

            <div className="grid gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 md:grid-cols-2">
              <div>
                <p className="text-xs font-black uppercase tracking-wide text-slate-500">
                  Empresa parceira
                </p>
                <p className="mt-2 font-bold">
                  Razão social: ________________________________
                </p>
                <p className="mt-2 font-bold">
                  Nome fantasia: ______________________________
                </p>
                <p className="mt-2 font-bold">
                  CNPJ: _______________________________________
                </p>
              </div>

              <div>
                <p className="text-xs font-black uppercase tracking-wide text-slate-500">
                  Responsável
                </p>
                <p className="mt-2 font-bold">
                  Nome: _______________________________________
                </p>
                <p className="mt-2 font-bold">
                  CPF: ________________________________________
                </p>
                <p className="mt-2 font-bold">
                  Telefone/e-mail: ____________________________
                </p>
              </div>
            </div>

            <h2 className="pt-4 text-xl font-black text-slate-950">
              1. Objeto da parceria
            </h2>

            <p>
              O presente contrato tem por objeto a participação da empresa no
              Programa de Parcerias Empresariais do Ecossistema Hot Dogueres,
              podendo envolver apoio institucional, presença em campanhas,
              eventos, ações sociais, projetos educacionais, ambientais, de
              proteção animal, culturais e demais iniciativas vinculadas ao
              ecossistema.
            </p>

            <h2 className="pt-4 text-xl font-black text-slate-950">
              2. Modalidade contratada
            </h2>

            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
              <p>
                <strong>Modalidade:</strong> {modalidade}
              </p>
              <p className="mt-2">
                <strong>Valor de referência:</strong> {valor}
              </p>
              <p className="mt-2">
                <strong>Vencimento mensal:</strong> até o dia 5 de cada mês.
              </p>
            </div>

            <p>
              Para o plano mensal de parceria, o valor comercial de referência é
              de <strong>R$ 10.000,00 por mês</strong>, salvo condição
              específica aprovada em proposta comercial, contrato aditivo ou
              negociação formal entre as partes.
            </p>

            <h2 className="pt-4 text-xl font-black text-slate-950">
              3. Sistema de cobrança
            </h2>

            <p>
              A cobrança da parceria poderá ser integrada ao sistema do
              Ecossistema Hot Dogueres, incluindo emissão de cobrança,
              acompanhamento financeiro, histórico de pagamentos, registro de
              pontuação e, quando disponível, cobrança recorrente por meio do
              Mercado Pago ou outro meio oficialmente adotado.
            </p>

            <p>
              A empresa parceira declara ciência de que a ativação completa no
              ecossistema poderá depender da confirmação do cadastro, aprovação
              interna, assinatura do contrato e confirmação do primeiro
              pagamento.
            </p>

            <h2 className="pt-4 text-xl font-black text-slate-950">
              4. Pontuação no Ranking do Bem
            </h2>

            <p>
              A empresa parceira poderá acumular pontos no Ranking do Bem
              conforme sua modalidade, pagamentos aprovados, participação em
              ações, presença em eventos, ativações, doações, permutas e demais
              critérios validados pela equipe Hot Dogueres.
            </p>

            <ul className="ml-5 list-disc space-y-2">
              <li>
                Parceiro mensal de alimentação: 1.000 pontos por mês pago.
              </li>
              <li>
                Parceiro mensal de alimentação animal: 800 pontos por mês pago.
              </li>
              <li>
                Patrocínios especiais e ações específicas poderão ter pontuação
                própria conforme regulamento.
              </li>
              <li>
                Pontos manuais dependerão de validação oficial da equipe.
              </li>
            </ul>

            <h2 className="pt-4 text-xl font-black text-slate-950">
              5. Atrasos, regularização e cancelamento
            </h2>

            <p>
              O pagamento mensal deverá ser realizado até o dia 5 de cada mês.
              Em caso de atraso, a empresa poderá ser notificada para
              regularização. Caso o pagamento não seja regularizado ou negociado
              até o dia 25 do respectivo mês, a parceria poderá ser suspensa ou
              cancelada, com retirada da marca de páginas, materiais e ativações
              futuras.
            </p>

            <h2 className="pt-4 text-xl font-black text-slate-950">
              6. Exposição da marca
            </h2>

            <p>
              A exposição da marca da empresa parceira poderá ocorrer em páginas
              do site, materiais institucionais, ações públicas, eventos,
              campanhas e áreas de patrocinadores, respeitando a modalidade
              contratada, disponibilidade, ordem de formalização, pagamento e
              critérios comerciais do programa.
            </p>

            <h2 className="pt-4 text-xl font-black text-slate-950">
              7. Área do Parceiro
            </h2>

            <p>
              Quando disponível, a empresa poderá acompanhar informações
              relacionadas à parceria pela Área do Parceiro HotCore, incluindo
              status da parceria, pagamentos, pontuação, histórico de
              participação, benefícios e registros do programa.
            </p>

            <h2 className="pt-4 text-xl font-black text-slate-950">
              8. Assinatura e validade
            </h2>

            <p>
              O presente contrato poderá ser formalizado por assinatura física,
              assinatura digital ou outro meio aceito entre as partes. A validade
              da parceria dependerá da assinatura, aprovação interna e
              confirmação dos pagamentos aplicáveis.
            </p>

            <div className="quebra-pagina grid gap-8 pt-12 md:grid-cols-2">
              <div className="border-t border-slate-400 pt-4 text-center">
                <p className="font-black">Ecossistema Hot Dogueres</p>
                <p className="mt-1 text-sm text-slate-600">
                  Organização / Representante
                </p>
              </div>

              <div className="border-t border-slate-400 pt-4 text-center">
                <p className="font-black">Empresa Parceira</p>
                <p className="mt-1 text-sm text-slate-600">
                  Representante legal
                </p>
              </div>
            </div>

            <p className="pt-8 text-center text-sm font-semibold text-slate-600">
              Aracaju/SE, {formatarDataAtual()}.
            </p>
          </section>
        </article>
      </section>
    </main>
  );
}
