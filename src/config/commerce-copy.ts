import type { Lang } from "@/config/countries";

type CommerceCopy = {
  checkPrice: string;
  comingSoon: string;
  notAffiliate: string;
  shopByCategory: string;
  bestDiscounts: string;
  bestPerCategory: string;
  bestPerCategoryIntro: string;
  productCount: (n: number) => string;
  ratingFrom: (source: string, n?: number) => string;
  ourTake: string;
  disclosure: string;
};

export const COMMERCE_COPY: Record<Lang, CommerceCopy> = {
  en: {
    checkPrice: "Check current price", comingSoon: "Link coming soon", notAffiliate: "Not an affiliate link",
    shopByCategory: "Shop by category", bestDiscounts: "Best discounts", bestPerCategory: "Top pick in each category",
    bestPerCategoryIntro: "The biggest verified discount in each category on the day we checked prices.",
    productCount: (n) => `${n} product${n === 1 ? "" : "s"}`,
    ratingFrom: (s, n) => (n ? `${n.toLocaleString("en-IN")} ${s} ratings` : `${s} rating`),
    ourTake: "Our take",
    disclosure: "TrendNations may earn a commission when you purchase through links on this page. This does not affect the price you pay or our editorial recommendations.",
  },
  de: {
    checkPrice: "Aktuellen Preis prüfen", comingSoon: "Link folgt in Kürze", notAffiliate: "Kein Affiliate-Link",
    shopByCategory: "Nach Kategorie", bestDiscounts: "Höchste Rabatte", bestPerCategory: "Top-Tipp je Kategorie",
    bestPerCategoryIntro: "Der höchste geprüfte Rabatt je Kategorie am Tag unserer Preisprüfung.",
    productCount: (n) => `${n} Produkt${n === 1 ? "" : "e"}`,
    ratingFrom: (s, n) => (n ? `${n.toLocaleString("de-DE")} Bewertungen bei ${s}` : `Bewertung bei ${s}`),
    ourTake: "Unser Fazit",
    disclosure: "TrendNations erhält möglicherweise eine Provision, wenn Sie über Links auf dieser Seite kaufen. Das ändert weder Ihren Preis noch unsere redaktionellen Empfehlungen.",
  },
  fr: {
    checkPrice: "Vérifier le prix actuel", comingSoon: "Lien bientôt disponible", notAffiliate: "Lien non affilié",
    shopByCategory: "Par catégorie", bestDiscounts: "Plus fortes remises", bestPerCategory: "Notre choix par catégorie",
    bestPerCategoryIntro: "La plus forte remise vérifiée dans chaque catégorie, le jour du relevé des prix.",
    productCount: (n) => `${n} produit${n === 1 ? "" : "s"}`,
    ratingFrom: (s, n) => (n ? `${n.toLocaleString("fr-FR")} avis ${s}` : `Note ${s}`),
    ourTake: "Notre avis",
    disclosure: "TrendNations peut percevoir une commission sur les achats effectués via les liens de cette page. Cela ne change ni le prix payé ni nos recommandations éditoriales.",
  },
  pt: {
    checkPrice: "Confira o preço atual", comingSoon: "Link em breve", notAffiliate: "Link sem afiliação",
    shopByCategory: "Por categoria", bestDiscounts: "Maiores descontos", bestPerCategory: "Destaque de cada categoria",
    bestPerCategoryIntro: "O maior desconto conferido em cada categoria no dia da checagem de preços.",
    productCount: (n) => `${n} produto${n === 1 ? "" : "s"}`,
    ratingFrom: (s, n) => (n ? `${n.toLocaleString("pt-BR")} avaliações na ${s}` : `Avaliação na ${s}`),
    ourTake: "Nossa opinião",
    disclosure: "A TrendNations pode receber comissão por compras feitas pelos links desta página. Isso não altera o preço que você paga nem nossas recomendações editoriais.",
  },
  ja: {
    checkPrice: "最新価格を確認", comingSoon: "リンク準備中", notAffiliate: "アフィリエイトリンクではありません",
    shopByCategory: "カテゴリー別", bestDiscounts: "割引率の高い商品", bestPerCategory: "カテゴリー別のおすすめ",
    bestPerCategoryIntro: "価格確認日に各カテゴリーで最も割引率が高かった商品です。",
    productCount: (n) => `${n}商品`,
    ratingFrom: (s, n) => (n ? `${s}の評価 ${n.toLocaleString("ja-JP")}件` : `${s}の評価`),
    ourTake: "編集部の評価",
    disclosure: "このページのリンクから購入されると、TrendNationsが手数料を受け取る場合があります。お支払い価格や編集上のおすすめには影響しません。",
  },
};
