import { TrackedCheckoutLink } from "./tracking";

const OFFER_PRICE = 47;

const stack = [
  {
    title: "App Precifica Mix completo",
    text: "Fichas técnicas, custo real, CMV, margem líquida, markup e lucro em R$ por lanche.",
  },
  {
    title: "Preço certo por canal",
    text: "Balcão, iFood (17,19%), 99Food e maquininha, cada um com a sua margem.",
  },
  {
    title: "Simulador de choque de custos",
    text: "A carne subiu? Veja o novo preço ideal sem mexer no seu estoque.",
  },
  {
    title: "Impacto em R$ por mês e por ano",
    text: "Compare o preço atual com o recomendado e veja quanto você deixa de ganhar.",
  },
  {
    title: "50 insumos prontos + estoque",
    text: "Comece em minutos e acompanhe entradas, saídas e histórico de custos.",
  },
  {
    title: "Videoaulas e suporte no WhatsApp",
    text: "Passo a passo para cadastrar e precificar, com ajuda humana quando precisar.",
  },
];

const discoveries = [
  "Quanto você realmente lucra em cada lanche, em R$ e em %",
  "Qual produto do cardápio está dando prejuízo",
  "Quanto cobrar no iFood para a taxa não sair do seu bolso",
  "Quanto você deixa de ganhar por mês com o preço errado",
];

export function OfferCard({ checkoutUrl }: { checkoutUrl: string }) {
  return (
    <div className="pm-offer" aria-label="Oferta Precifica Mix">
      <span className="pm-offer-ribbon">OFERTA ÚNICA · PAGAMENTO ÚNICO</span>
      <span className="pm-plan-eyebrow">PRECIFICA MIX + BÔNUS</span>
      <h3>Tudo para precificar seus lanches com lucro, por menos de R$ 1,60 ao dia.</h3>

      <div className="pm-offer-price">
        <strong>R$ {OFFER_PRICE}<span>,00</span></strong>
        <small>uma vez só · sem mensalidade · acesso imediato</small>
      </div>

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
          30 fichas técnicas em PDF: 20 lanches, 5 porções e 5 combos com custo, preço no balcão e preço no iFood para você adaptar.
        </span>
        <div className="pm-bonus-shots">
          <img src="/bonus-ficha-xbacon.jpg" alt="Ficha técnica do X-Bacon" />
          <img src="/bonus-resumo-cardapio.jpg" alt="Tabela do cardápio com preço certo" />
        </div>
      </div>

      <div className="pm-offer-math">
        Se você corrigir só <b>R$ 3</b> em um lanche, o Precifica Mix se paga em cerca de <b>16 vendas</b>.
        <small>Exemplo educativo. O resultado real depende da sua operação.</small>
      </div>

      <TrackedCheckoutLink className="pm-plan-btn pm-offer-btn" baseUrl={checkoutUrl} offerValue={OFFER_PRICE}>
        QUERO PRECIFICAR CERTO POR R$ 47 →
      </TrackedCheckoutLink>
      <div className="pm-offer-guarantee">
        <b>7</b>
        <span><strong>Risco zero: 7 dias de garantia</strong>Não gostou? Devolvemos o seu dinheiro. Você testa com seus próprios lanches e só fica se enxergar o lucro.</span>
      </div>
      <small className="pm-offer-secure">
        🔒 Compra segura pela Hotmart · Garantia incondicional de 7 dias: se não fizer sentido, você pede o reembolso.
      </small>
    </div>
  );
}
