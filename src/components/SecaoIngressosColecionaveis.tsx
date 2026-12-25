"use client";

import Image from "next/image";
import { useIngressosColecionaveisStore } from "@/stores/useIngressosColecionaveisStore";
import { ingressos as ingressosData } from "@/data/ingressos";

export default function SecaoIngressosColecionaveis() {
  const {
    quantidades,
    incluirSextoIngresso,
    adicionar,
    remover,
    alternarSextoIngresso,
    irParaCadastro,
  } = useIngressosColecionaveisStore();

  const totalComuns = Object.values(quantidades).reduce((acc, q) => acc + q, 0);

  return (
    <section id="ingressos-colecionaveis" className="w-full scroll-mt-28">
      <div className="rounded-[2rem] bg-gray-950 p-5 text-white shadow-xl md:p-8">
        <div className="text-center">
          <p className="inline-flex rounded-full bg-yellow-400 px-5 py-2 text-xs font-black uppercase tracking-wide text-gray-950">
            Ingressos Colecionáveis
          </p>
          <h2 className="mt-4 text-3xl font-black leading-tight md:text-5xl">
            Garanta seu ingresso, apoie a causa e colecione memórias
          </h2>
          <p className="mx-auto mt-4 max-w-4xl text-sm font-bold leading-relaxed text-gray-300">
            Cada ingresso é uma peça de colecionador e representa 1kg de alimento para a campanha Hot Dogueres Salva Vidas. Junte 5 ingressos e ganhe o direito de comprar a edição especial "Eternizado na História".
          </p>
        </div>

        <div className="mt-7 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {ingressosData.map((ingresso) => (
            <article
              key={ingresso.id}
              className={`flex flex-col rounded-[2rem] p-5 text-gray-950 shadow-lg ${ingresso.especial ? "bg-yellow-50" : "bg-white"}`}
            >
              <div className="relative h-80 overflow-hidden rounded-[1.5rem] bg-gray-100 shadow-inner">
                <Image
                  src={ingresso.imagem}
                  alt={ingresso.nome}
                  fill
                  sizes="(max-width: 768px) 100vw, 360px"
                  className="object-contain p-2"
                  unoptimized
                />
              </div>

              <div className="flex flex-1 flex-col pt-5">
                <h3 className="text-xl font-black leading-tight">
                  {ingresso.nome}
                </h3>
                <p className="mt-2 text-sm font-bold text-gray-600">
                  {ingresso.descricao}
                </p>

                <div className="mt-auto pt-4">
                  {ingresso.especial ? (
                    <div className="text-center">
                       <label className="flex items-center justify-center gap-3 rounded-full bg-yellow-400 p-4 font-black text-gray-950">
                        <input
                          type="checkbox"
                          checked={incluirSextoIngresso}
                          onChange={alternarSextoIngresso}
                          disabled={totalComuns < 5}
                          className="h-6 w-6 accent-red-600"
                        />
                        Incluir na compra
                      </label>
                      {totalComuns < 5 && <p className="mt-2 text-xs font-bold text-red-600">Requer 5 ingressos comuns</p>}
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-4">
                      <button onClick={() => remover(ingresso.id)} className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-200 text-2xl font-bold transition hover:bg-gray-300">-</button>
                      <span className="text-3xl font-black w-10 text-center">{quantidades[ingresso.id] || 0}</span>
                      <button onClick={() => adicionar(ingresso.id)} className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-2xl font-bold text-white transition hover:bg-red-700">+</button>
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

         <div className="mt-8 text-center">
            <button 
              onClick={irParaCadastro}
              disabled={totalComuns === 0}
              className="rounded-full bg-yellow-400 px-8 py-4 text-sm font-black uppercase tracking-wide text-gray-950 shadow-lg transition hover:bg-yellow-500 disabled:cursor-not-allowed disabled:bg-gray-300"
            >
              Finalizar Compra e Ir para o Cadastro
            </button>
          </div>
      </div>
    </section>
  );
}
