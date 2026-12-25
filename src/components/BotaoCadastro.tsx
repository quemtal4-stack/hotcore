// src/components/BotaoCadastro.tsx (Refatorado)
import ButtonLink from "@/components/ButtonLink";

export default function BotaoCadastro() {
  return (
    <ButtonLink
      href="/cadastro"
      variant="solid"
      aria-label="Ir para a página de cadastro"
      // Note que a maioria das classes de estilo sumiu, pois já estão no ButtonLink.
      // Mantemos apenas as que são realmente específicas deste botão.
      className="inline-flex items-center justify-center px-5 py-3 tracking-wide active:scale-95"
    >
      Ir para cadastro
    </ButtonLink>
  );
}
