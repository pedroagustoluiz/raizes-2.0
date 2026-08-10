export type Product = {
  id: string;
  image: string;
  title: string;
  description: string;
  price: string;
};

export type Unit = {
  id: string;
  name: string;
  address: string;
  menu: Product[];
};

const images: Record<string, string> = {
  "carne-de-sol":
    "https://i.panelinha.com.br/i1/bk-8335-cp-2019-01-03-11389.webp",
  "acaraje":
    "https://espaconatelie.com.br/wp-content/uploads/2025/02/receita-do-acaraje.jpg",
  "baiao-de-dois":
    "https://www.estadao.com.br/resizer/v2/DS6BKZ55RJCBJMZ73ZXTNYYZSI.jpeg?quality=80&auth=b71b6cc749a93323e6ef03548fb88e1810d1b4f1783cd7f433891ef07503eb8d&width=720&height=410&smart=true",
  "cuscuz-nordestino":
    "https://irp.cdn-website.com/33406c6e/dms3rep/multi/opt/cuscuz-nordestino-640w.jpg",
  tapioca:
    "https://saintclairebakery.com.br/wp-content/uploads/2023/08/tapioca-2472281_1280-min.jpg",
  cocada:
    "https://www.nacozinhadahelo.com.br/wp-content/uploads/2025/06/cocada-branca-acucarada.jpg",
  "galinha-caipira":
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQULcEBePFDG9lu5zXnPc0SMoPPekHnWgBGiSfiRUAO0QK2-qmFkYwAIYbd&s=10",
  "moqueca-de-peixe":
    "https://www.leiliane.com.br/wp-content/uploads/2017/08/moqueca_baiana_1.jpg",
  "bobo-de-camarao":
    "https://s2-receitas.glbimg.com/EjuTX2Qp9-ko49-5dIFofZYd1s0=/1280x0/filters:format(jpeg)/https://i.s3.glbimg.com/v1/AUTH_1f540e0b94d8437dbbc39d567a1dee68/internal_photos/bs/2022/U/K/zp2llURnexxCaOgLe8iA/bobo-de-camarao-receita-2.jpg",
  "macaxeira-frita":
    "https://guiadacozinha.com.br/wp-content/uploads/2015/01/Mandioca-frita.jpg",
  "queijo-coalho":
    "https://conduzlaticinios.com.br/wp-content/uploads/2021/10/queijo-coalho-1642018793439_v2_1255x835.jpg",
  "feijao-verde":
    "https://s2-g1.glbimg.com/tzc0P7SJYLz7DT3SklVPCFZYhwY=/0x0:1152x864/600x0/smart/filters:gifv():strip_icc()/i.s3.glbimg.com/v1/AUTH_59edd422c0c84a879bd37670ae4f538a/internal_photos/bs/2021/O/e/Hfg35lTIWMABw7EZB6Dw/whatsapp-image-2021-05-29-at-20.04.02.jpeg",
  "bolo-de-rolo":
    "https://www.sabornamesa.com.br/media/k2/items/cache/041f8ef5b15effcb1dc4f41914f9679e_XL.jpg",
  cartola:
    "https://receitinhadavovo.com.br/wp-content/uploads/2026/06/cartola.jpg",
  "pudim-de-leite":
    "https://teamodoce.com.br/wp-content/uploads/2025/03/Pudim-de-Leite-Condensado-com-Furinhos-Novo.webp",
  "suco-de-caju":
    "https://guiadacozinha.com.br/wp-content/uploads/2024/08/Suco-de-caju-com-a-fruta.jpg",
  "caipirinha-de-caju":
    "https://www.estadao.com.br/resizer/v2/UP2GUZEH4RCJDADDPQP6VEXJNQ.jpg?quality=80&auth=d2d886d62c30ff88fb6ef4e8d38df8ccd32bad75ca2c53e075578bfd7db43822&width=720&height=410&smart=true",
  mungunza:
    "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjMLEEzuE_JGIyhOcnBirXMSCVNQcaVkPvcuq-hXCqbSylrCwZLEHBc0Iv4wsvpMZ3XcGUyZTFwSxvLGbq856DkBGY3hqWUIygi9JMU4u7cM1F6APiS-jitn57HcAv33mcJDx-E66uXT0RJFuP2Mqwtr7mTW99sJBS2nbSihMfFudzbnWRH1Yftd__4/s2000/receita-de-mungunz%C3%A1-doce.jpg",
  "arroz-doce":
    "https://teamodoce.com.br/wp-content/uploads/2025/05/arroz-doce-com-coco-queimado.webp",
  "arroz-de-coco":
    "https://i0.wp.com/pitadinha.com/wp-content/uploads/2011/06/DSCF5987.jpg?fit=2048%2C1536&ssl=1",
};

const fullMenu: Product[] = [
  {
    id: "carne-de-sol",
    image: images["carne-de-sol"],
    title: "Carne de Sol",
    description: "Carne seca na manteiga de garrafa, com macaxeira cozida e feijão verde",
    price: "R$ 45,90",
  },
  {
    id: "baiao-de-dois",
    image: images["baiao-de-dois"],
    title: "Baião de Dois",
    description: "Arroz com feijão verde, queijo coalho derretido e bacon crocante",
    price: "R$ 32,00",
  },
  {
    id: "galinha-caipira",
    image: images["galinha-caipira"],
    title: "Galinha Caipira",
    description: "Galinha cozida com legumes, temperada com cheiro-verde e pimenta",
    price: "R$ 38,00",
  },
  {
    id: "moqueca-de-peixe",
    image: images["moqueca-de-peixe"],
    title: "Moqueca de Peixe",
    description: "Peixe fresco cozido no leite de coco com pimentões, tomate e coentro",
    price: "R$ 48,00",
  },
  {
    id: "feijao-verde",
    image: images["feijao-verde"],
    title: "Feijão Verde com Queijo Coalho",
    description: "Feijão verde cozido com queijo coalho e linguiça calabresa",
    price: "R$ 28,00",
  },
  {
    id: "acaraje",
    image: images.acaraje,
    title: "Acarajé",
    description: "Bolinho de feijão-fradinho frito no azeite de dendê, com vatapá e camarão",
    price: "R$ 18,00",
  },
  {
    id: "bobo-de-camarao",
    image: images["bobo-de-camarao"],
    title: "Bobó de Camarão",
    description: "Camarões cozidos em purê de mandioca com leite de coco e pimenta",
    price: "R$ 40,00",
  },
  {
    id: "tapioca",
    image: images.tapioca,
    title: "Tapioca Recheada",
    description: "Goma de tapioca recheada com queijo coalho e carne de sol desfiada",
    price: "R$ 22,00",
  },
  {
    id: "cuscuz-nordestino",
    image: images["cuscuz-nordestino"],
    title: "Cuscuz Nordestino",
    description: "Flocão de milho cozido no vapor, servido com ovo, queijo e manteiga de garrafa",
    price: "R$ 15,00",
  },
  {
    id: "macaxeira-frita",
    image: images["macaxeira-frita"],
    title: "Macaxeira Frita",
    description: "Mandioca frita crocante, temperada com alho e cheiro-verde",
    price: "R$ 16,00",
  },
  {
    id: "queijo-coalho",
    image: images["queijo-coalho"],
    title: "Queijo Coalho na Brasa",
    description: "Queijo coalho grelhado na brasa, servido com mel de engenho",
    price: "R$ 18,00",
  },
  {
    id: "arroz-de-coco",
    image: images["arroz-de-coco"],
    title: "Arroz de Coco",
    description: "Arroz cozido no leite de coco com coco ralado fresco",
    price: "R$ 12,00",
  },
  {
    id: "bolo-de-rolo",
    image: images["bolo-de-rolo"],
    title: "Bolo de Rolo",
    description: "Fino bolo de massa com goiabada, tradição pernambucana",
    price: "R$ 10,00",
  },
  {
    id: "cocada",
    image: images.cocada,
    title: "Cocada Baiana",
    description: "Doce de coco ralado cozido com açúcar e leite condensado",
    price: "R$ 8,00",
  },
  {
    id: "cartola",
    image: images.cartola,
    title: "Cartola",
    description: "Banana frita com queijo coalho, açúcar e canela — clássico pernambucano",
    price: "R$ 14,00",
  },
  {
    id: "pudim-de-leite",
    image: images["pudim-de-leite"],
    title: "Pudim de Leite",
    description: "Pudim caseiro cremoso com calda de caramelo",
    price: "R$ 12,00",
  },
  {
    id: "mungunza",
    image: images.mungunza,
    title: "Mungunzá (Canjica Doce)",
    description: "Milho branco cozido com leite de coco, açúcar e canela",
    price: "R$ 10,00",
  },
  {
    id: "arroz-doce",
    image: images["arroz-doce"],
    title: "Arroz Doce",
    description: "Arroz cozido no leite com açúcar, canela e cravo",
    price: "R$ 9,00",
  },
  {
    id: "suco-de-caju",
    image: images["suco-de-caju"],
    title: "Suco de Caju",
    description: "Suco natural de caju, doce e refrescante",
    price: "R$ 10,00",
  },
  {
    id: "caipirinha-de-caju",
    image: images["caipirinha-de-caju"],
    title: "Caipirinha de Caju",
    description: "Cachaça artesanal com suco de caju e limão",
    price: "R$ 16,00",
  },
];

const findProduct = (id: string) => {
  const product = fullMenu.find((item) => item.id === id);
  if (!product) throw new Error(`Produto não encontrado: ${id}`);
  return product;
};

const buildMenu = (
  items: Array<{ id: string; price?: string; description?: string }>,
): Product[] =>
  items.map(({ id, price, description }) => ({
    ...findProduct(id),
    price: price ?? findProduct(id).price,
    description: description ?? findProduct(id).description,
  }));

export type ProductOffer = Product & {
  category: string;
};

const categoriesByProduct: Record<string, string> = {
  cocada: "Doces",
  "bolo-de-rolo": "Doces",
  cartola: "Doces",
  "pudim-de-leite": "Doces",
  mungunza: "Doces",
  "arroz-doce": "Doces",
  "suco-de-caju": "Bebidas",
  "caipirinha-de-caju": "Bebidas",
};

const weeklyOffers: Array<{ id: string; price: string }> = [
  { id: "carne-de-sol", price: "R$ 39,90" },
  { id: "acaraje", price: "R$ 14,00" },
  { id: "baiao-de-dois", price: "R$ 26,90" },
  { id: "cuscuz-nordestino", price: "R$ 12,00" },
  { id: "tapioca", price: "R$ 18,00" },
  { id: "cocada", price: "R$ 6,00" },
];

export const getProductCategory = (id: string) =>
  categoriesByProduct[id] ?? "Comidas Típicas";

export const offerProducts: ProductOffer[] = weeklyOffers.map(
  ({ id, price }) => ({
    ...findProduct(id),
    price,
    category: getProductCategory(id),
  }),
);


export const units: Unit[] = [
  {
    id: "centro-sp",
    name: "Centro - São Paulo",
    address: "Rua das Flores, 123 - Centro - SP",
    menu: buildMenu([
      { id: "carne-de-sol" },
      { id: "baiao-de-dois" },
      { id: "galinha-caipira", price: "R$ 40,00" },
      { id: "moqueca-de-peixe", price: "R$ 50,00" },
      { id: "acaraje", price: "R$ 20,00" },
      { id: "bobo-de-camarao" },
      { id: "tapioca" },
      { id: "cuscuz-nordestino" },
      { id: "macaxeira-frita" },
      { id: "queijo-coalho" },
      { id: "feijao-verde" },
      { id: "bolo-de-rolo" },
      { id: "cocada" },
      { id: "cartola" },
      { id: "pudim-de-leite" },
      { id: "mungunza" },
      { id: "suco-de-caju" },
      { id: "caipirinha-de-caju", price: "R$ 18,00" },
    ]),
  },
  {
    id: "recife",
    name: "Recife - PE",
    address: "Av. Boa Viagem, 500 - Boa Viagem - PE",
    menu: buildMenu([
      {
        id: "carne-de-sol",
        price: "R$ 42,00",
        description: "Receita pernambucana com feijão verde e macaxeira",
      },
      { id: "acaraje", price: "R$ 16,00" },
      { id: "tapioca", price: "R$ 20,00" },
      { id: "baiao-de-dois", price: "R$ 30,00" },
      { id: "cuscuz-nordestino", price: "R$ 14,00" },
      { id: "bolo-de-rolo", price: "R$ 8,00" },
      { id: "cartola" },
      { id: "cocada" },
      { id: "suco-de-caju", price: "R$ 8,00" },
    ]),
  },
  {
    id: "fortaleza",
    name: "Fortaleza - CE",
    address: "Rua Iracema, 88 - Meireles - CE",
    menu: buildMenu([
      {
        id: "carne-de-sol",
        price: "R$ 48,00",
        description: "Com purê de macaxeira e manteiga de garrafa",
      },
      {
        id: "baiao-de-dois",
        price: "R$ 28,00",
        description: "Com calabresa e bacon defumado",
      },
      { id: "cuscuz-nordestino", price: "R$ 13,00" },
      {
        id: "acaraje",
        price: "R$ 15,00",
        description: "Estilo cearense, crocante por fora",
      },
      { id: "tapioca", price: "R$ 19,00" },
      { id: "macaxeira-frita", price: "R$ 14,00" },
      { id: "queijo-coalho", price: "R$ 16,00" },
      { id: "arroz-de-coco" },
      { id: "mungunza" },
      { id: "arroz-doce" },
      { id: "cocada", price: "R$ 7,00" },
      { id: "pudim-de-leite", price: "R$ 10,00" },
      { id: "suco-de-caju" },
      { id: "caipirinha-de-caju", price: "R$ 14,00" },
    ]),
  },
];

const UNIT_STORAGE_KEY = "raizes-unidade-selecionada";

export const getSelectedUnit = (): string => {
  const saved = sessionStorage.getItem(UNIT_STORAGE_KEY);
  if (saved && units.some((unit) => unit.id === saved)) {
    return saved;
  }
  return units[0].id;
};

export const saveSelectedUnit = (id: string) => {
  sessionStorage.setItem(UNIT_STORAGE_KEY, id);
};
