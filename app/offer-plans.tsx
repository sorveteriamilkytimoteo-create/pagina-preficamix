import { TrackedCheckoutLink } from "./tracking";

const OFFER_PRICE = 47;

const stack = [
  { title: "App Precifica Mix completo", text: "Custo, margem e lucro em R$ por lanche." },
  { title: "Preço certo por canal", text: "Balcão, iFood, 99Food e maquininha." },
  { title: "Simulador de custos", text: "A carne subiu? Veja o novo preço na hora." },
  { title: "Impacto por mês e por ano", text: "Quanto o preço errado te custa." },
  { title: "50 insumos prontos + estoque", text: "Comece em minutos." },
  { title: "Videoaulas + suporte no WhatsApp", text: "Passo a passo e ajuda de verdade." },
];

const discoveries = [
  "Quanto cada lanche lucra de verdade",
  "Qual item do cardápio dá prejuízo",
  "Quanto cobrar no iFood sem perder margem",
  "Quanto você deixa de ganhar por mês",
];

export function OfferCard({ checkoutUrl }: { checkoutUrl: string }) {
  return (
    <div className="pm-offer" aria-label="Oferta Precifica Mix">
      <span className="pm-offer-ribbon">KIT PREÇO CERTO</span>
      <h3>Precificação + CMV + 30 fichas técnicas para seu lanche dar lucro.</h3>

      <div className="pm-offer-discover">
        <b>NO PRIMEIRO DIA VOCÊ DESCOBRE</b>
        <ul>
          {discoveries.map((item) => (
            <li key={item}><span aria-hidden="true">✓</span>{item}</li>
          ))}
        </ul>
      </div>

      <ul className="pm-offer-stack">
        {stack.map((item) => (
          <li key={item.title}>
            <span aria-hidden="true">✓</span>
            <div><strong>{item.title}</strong><small>{item.text}</small></div>
          </li>
        ))}
      </ul>

      <div className="pm-bonus-preview pm-offer-bonus">
        <img src="/bonus-capa-pdf.jpg" alt="Capa do bônus com 30 fichas técnicas de hamburgueria" />
        <span>
          <b>BÔNUS INCLUÍDO</b>
          30 fichas técnicas prontas de hamburgueria, com custo e preço no balcão e no iFood.
        </span>
        <div className="pm-bonus-shots">
          <img src="/bonus-ficha-xbacon.jpg" alt="Ficha técnica do X-Bacon" />
          <img src="/bonus-resumo-cardapio.jpg" alt="Tabela do cardápio com preço certo" />
        </div>
      </div>

      <div className="pm-offer-guarantee">
        <b>7</b>
        <span><strong>Risco zero: 7 dias de garantia</strong>Não gostou? Devolvemos o seu dinheiro.</span>
      </div>

      <div className="pm-offer-price">
        <strong>R$ {OFFER_PRICE}<span>,00</span></strong>
        <small>uma vez só · sem mensalidade · acesso imediato</small>
      </div>

      <TrackedCheckoutLink className="pm-plan-btn pm-offer-btn" baseUrl={checkoutUrl} offerValue={OFFER_PRICE}>
        QUERO PRECIFICAR CERTO →
      </TrackedCheckoutLink>
      <small className="pm-offer-secure">🔒 Compra segura pela Hotmart</small>
    </div>
  );
}
