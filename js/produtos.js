// =============================================
//  BRASA & MASSA — Banco de dados de produtos
//  Para integração futura: substituir este array
//  por uma chamada de API (fetch/axios)
//  Ex: const produtos = await fetch('/api/produtos').then(r => r.json())
// =============================================

const PRODUTOS = [
  // ---- BURGERS ----
  {
    id: 1,
    nome: "Classic Brasa",
    categoria: "burger",
    preco: 32.90,
    desc: "Blend 180g, queijo cheddar artesanal, alface, tomate, cebola caramelizada e molho da casa.",
    emoji: "🍔",
    imagem: "img/produtos/classic-brasa.webp",
    destaque: false
  },
  {
    id: 2,
    nome: "Smash Double",
    categoria: "burger",
    preco: 42.90,
    desc: "Dois smash patties 90g, queijo americano duplo, pickles, mostarda e cebola crocante.",
    emoji: "🍔",
    imagem: "img/produtos/smash-double.webp",
    destaque: true
  },
  {
    id: 3,
    nome: "BBQ Bacon Monster",
    categoria: "burger",
    preco: 46.90,
    desc: "Blend 220g, bacon artesanal, queijo gouda defumado, cebola crispy e molho BBQ.",
    emoji: "🍔",
    imagem: "img/produtos/bbq-bacon-monster.png",
    destaque: false
  },
  {
    id: 4,
    nome: "Truffle Shroom",
    categoria: "burger",
    preco: 49.90,
    desc: "Blend 200g, cogumelos salteados, queijo brie, rúcula, e aioli de trufas negras.",
    emoji: "🍔",
    imagem: "img/produtos/truffle-shroom.avif",
    destaque: false
  },
  {
    id: 5,
    nome: "Frango Crispy",
    categoria: "burger",
    preco: 36.90,
    desc: "Sobrecoxa empanada crocante, repolho roxo, jalapeño, mayo de mel e mostarda.",
    emoji: "🍗",
    imagem: "img/produtos/frango-crispy.jpg",
    destaque: false
  },

  // ---- PIZZAS ----
  {
    id: 6,
    nome: "Margherita della Casa",
    categoria: "pizza",
    preco: 44.90,
    desc: "Molho de tomate San Marzano, mussarela de búfala, manjericão fresco e fio de azeite EVO.",
    emoji: "🍕",
    imagem: "img/produtos/margherita-della-casa.png",
    destaque: false
  },
  {
    id: 7,
    nome: "Pepperoni Inferno",
    categoria: "pizza",
    preco: 52.90,
    desc: "Pepperoni artesanal importado, mussarela, pimenta calabresa e mel de abelha nativa.",
    emoji: "🍕",
    imagem: "img/produtos/peperone-inferno.png",
    destaque: true
  },
  {
    id: 8,
    nome: "Quatro Queijos",
    categoria: "pizza",
    preco: 54.90,
    desc: "Mussarela, gorgonzola, parmesão 24 meses e catupiry. Coberta com nozes e mel.",
    emoji: "🍕",
    imagem: "img/produtos/quatro-queijos.jpg",
    destaque: false
  },
  {
    id: 9,
    nome: "Portuguesa Reimaginada",
    categoria: "pizza",
    preco: 50.90,
    desc: "Presunto defumado, ovo de codorna, palmito pupunha, azeitona e catupiry.",
    emoji: "🍕",
    imagem: "img/produtos/portuguesa-reimaginada.avif",
    destaque: false
  },
  {
    id: 10,
    nome: "Calabresa & Alho",
    categoria: "pizza",
    preco: 46.90,
    desc: "Calabresa artesanal, cebola roxa, alho assado e orégano de Minas.",
    emoji: "🍕",
    imagem: "img/produtos/calabresa-e-alho.jpg",
    destaque: false
  },

  // ---- BEBIDAS ----
  {
    id: 11,
    nome: "Limonada da Brasa",
    categoria: "bebida",
    preco: 12.90,
    desc: "Limonada suíça cremosa com raspas de limão siciliano. 500ml.",
    emoji: "🍋",
    imagem: "img/produtos/limonada.jfif",
    destaque: false
  },
  {
    id: 12,
    nome: "Refrigerante Lata",
    categoria: "bebida",
    preco: 7.90,
    desc: "Coca-Cola, Guaraná Antarctica, Fanta Laranja ou Sprite. 350ml.",
    emoji: "🥤",
    imagem: "img/produtos/refrigerante-lata.webp",
    destaque: false
  },
  {
    id: 13,
    nome: "Água com Gás",
    categoria: "bebida",
    preco: 5.90,
    desc: "Água mineral com gás 500ml.",
    emoji: "💧",
    imagem: "img/produtos/agua-com-gas.jfif",
    destaque: false
  },
  {
    id: 14,
    nome: "Milk Shake Artesanal",
    categoria: "bebida",
    preco: 18.90,
    desc: "Ovomaltine, Nutella, Morango ou Baunilha. 400ml com chantilly.",
    emoji: "🥛",
    imagem: "img/produtos/milk-shake-artesanal.jfif",
    destaque: true
  }
];

// Formata preço em BRL
function formatarPreco(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
