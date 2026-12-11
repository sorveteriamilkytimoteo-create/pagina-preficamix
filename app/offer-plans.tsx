import { TrackedCheckoutLink } from "./tracking";

const OFFER_PRICE = 47;

// Plano Essencial: só aparece quando os dois valores abaixo existem no ambiente.
// #link-checkout-basico  →  NEXT_PUBLIC_CHECKOUT_BASICO_URL (link do checkout na Hotmart)
// preço do plano básico   →  NEXT_PUBLIC_PRECO_BASICO (ex.: 27)
const BASIC_URL = process.env.NEXT_PUBLIC_CHECKOUT_BASICO_URL;
const BASIC_PRICE = Number(process.env.NEXT_PUBLIC_PRECO_BASICO);
const HAS_BASIC = Boolean(BASIC_URL) && Number.isFinite(BASIC_PRICE) && BASIC_PRICE > 0;

const basicIncluded = [
  "Calculadora de Ficha Técnica e CMV",
  "Cadastro de ingredientes e embalagens",
  "Simulador básico de preço de venda",
];

const basicMissing = [
  "Rateio automático de custos fixos e taxas de apps",
  "Reajuste automático em cascata de fornecedores",
  "Bônus exclusivos e suporte prioritário",
];

const completeIncluded = [
  { strong: "Acesso completo ao app Precifica Mix", text: "fichas técnicas, CMV e preço por canal" },
  { strong: "Rateio automático de custos fixos e taxas de apps", text: "embute aluguel, equipe e comissões sem conta manual" },
  { strong: "Reajuste inteligente de fornecedores", text: "atualizou 1 insumo, os lanches que usam ele são recalculados na hora" },
  { strong: "Videoaulas passo a passo", text: "para configurar o app do jeito certo" },
];

const completeBonus = [
  { strong: "BÔNUS 1: 30 fichas técnicas prontas de hamburguerias", text: "20 lanches, 5 porções e 5 combos com custo e preço no balcão e no iFood" },
  { strong: "BÔNUS 2: suporte direto no WhatsApp", text: "para ajudar na montagem do seu primeiro cardápio" },
];

export function OfferPlans({ checkoutUrl }: { checkoutUrl: string }) {
  return (
    <div className={`pm-plans pm-plans-offer${HAS_BASIC ? "" : " pm-plans-single"}`} aria-label="Planos do Precifica Mix">
      {HAS_BASIC ? (
        <article className="pm-plan pm-plan-basic">
          <span className="pm-plan-eyebrow">PLANO ESSENCIAL</span>
          <p>Para começar a organizar seus primeiros itens</p>
          <div className="pm-plan-price">R$ {BASIC_PRICE}<span>,00</span></div>
          <ul>
            {basicIncluded.map((item) => (
              <li key={item}>✔️ {item}</li>
            ))}
            {basicMissing.map((item) => (
              <li key={item} className="pm-plan-off">❌ {item}</li>
            ))}
          </ul>
          <TrackedCheckoutLink className="pm-plan-btn pm-plan-btn-outline" baseUrl={BASIC_URL as string} offerValue={BASIC_PRICE}>
            COMEÇAR COM O PLANO ESSENCIAL
          </TrackedCheckoutLink>
        </article>
      ) : null}

      <article className="pm-plan pm-plan-featured pm-plan-complete" aria-label="Oferta Precifica Mix">
        <span className="pm-plan-ribbon">MAIS ESCOLHIDO</span>
        <span className="pm-plan-eyebrow">SISTEMA PRECIFICAÇÃO &amp; CMV LUCRATIVO</span>
        <h3>Tudo o que você precisa para blindar sua margem no salão e no delivery</h3>

        <ul className="pm-plan-list">
          {completeIncluded.map((item) => (
            <li key={item.strong}>✅ <strong>{item.strong}</strong> <small>{item.text}</small></li>
          ))}
          {completeBonus.map((item) => (
            <li key={item.strong} className="pm-plan-bonus-line">🎁 <strong>{item.strong}</strong> <small>{item.text}</small></li>
          ))}
        </ul>

        <div className="pm-offer-price">
          <strong>R$ {OFFER_PRICE}<span>,00</span></strong>
          <small>pagamento único · sem mensalidade · acesso imediato</small>
        </div>

        <TrackedCheckoutLink className="pm-plan-btn pm-plan-btn-main" baseUrl={checkoutUrl} offerValue={OFFER_PRICE}>
          LIBERAR ACESSO COMPLETO AGORA
        </TrackedCheckoutLink>

        <div className="pm-offer-guarantee">
          <b aria-hidden="true">7</b>
          <span>
            <strong>🛡️ Garantia incondicional de 7 dias</strong>
            Teste no seu cardápio e, se não fizer sentido para o seu negócio, devolvemos 100% do seu investimento.
          </span>
        </div>
        <small className="pm-offer-secure">🔒 Compra segura pela Hotmart</small>
      </article>
    </div>
  );
}

// Mantido para compatibilidade com importações antigas.
export const OfferCard = OfferPlans;
