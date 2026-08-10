import { CheckCircle2, ChefHat, Leaf, MapPin, Truck } from "lucide-react";
import { useRef, useState } from "react";
import Button from "../components/Button";
import Card from "../components/Card";
import DepoimentosSection from "../components/DepoimentosSection";
import UnidadeSelectorSection from "../components/UnidadeSelectorSection";
import { adicionarAoCarrinho, parsePreco } from "../data/carrinho";
import {
  obterCategoriaProduto,
  produtosOfertas,
  type Produto,
} from "../data/unidades";

const diferenciais = [
  {
    icon: Leaf,
    title: "Produtos Regionais",
    description:
      "Ingredientes selecionados direto do Nordeste, com sabor autêntico e origem garantida.",
  },
  {
    icon: ChefHat,
    title: "Receitas Tradicionais",
    description:
      "Preparo artesanal que preserva a tradição e o carinho de quem cozinha com alma.",
  },
  {
    icon: Truck,
    title: "Entrega Rápida",
    description:
      "Seu pedido chega fresquinho até você, com agilidade e cuidado em cada entrega.",
  },
  {
    icon: MapPin,
    title: "Raízes Locais",
    description:
      "Apoiamos produtores e fornecedores da região, fortalecendo a economia nordestina.",
  },
];

const depoimentos = [
  {
    nome: "Maria Clara S.",
    texto:
      "A carne de sol é simplesmente incrível! Sabor de comida caseira, como na minha terra. Já virou pedido fixo aqui em casa.",
    nota: 5,
  },
  {
    nome: "João Pedro M.",
    texto:
      "Entrega rápida e produtos sempre frescos. Dá para sentir o cuidado em cada embalagem. Recomendo demais!",
    nota: 5,
  },
  {
    nome: "Ana Luísa R.",
    texto:
      "Encontrei aqui os sabores do Nordeste que tanto sentia falta. Qualidade excelente e atendimento muito atencioso.",
    nota: 5,
  },
];

const Home = () => {
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimeoutRef = useRef<number | null>(null);

  const mostrarToast = () => {
    setToastVisible(true);
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    toastTimeoutRef.current = window.setTimeout(
      () => setToastVisible(false),
      2500,
    );
  };

  const handleAddToCart = (produto: Produto) => {
    adicionarAoCarrinho({
      id: produto.id,
      image: produto.image,
      title: produto.title,
      category: obterCategoriaProduto(produto.id),
      unitPrice: parsePreco(produto.price),
    });

    mostrarToast();
  };

  return (
    <div>
      {toastVisible && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-lg bg-green-600 px-5 py-3 text-sm font-bold text-white shadow-lg transition-opacity duration-300"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0" />
          Pedido adicionado ao carrinho!
        </div>
      )}

      <div className="m-5 p-7 flex flex-col items-center justify-center gap-3 bg-linear-to-l from-orange-500 to-orange-800 text-white rounded-xl">
        <h1 className="text-2xl font-bold">Bem-vindo ao Raízes do Nordeste</h1>
        <p className="font-bold text-shadow-black">
          Produtos típicos direto do coração do Nordeste
        </p>

        <Button
          text="Ver produtos ➔"
          className="bg-white text-orange-500 hover:bg-orange-500 hover:text-white"
          onClick={() =>
            document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })
          }
        />
      </div>
      <div className="m-5 p-7 flex flex-col items-center justify-center gap-3 bg-amber-100 rounded-xl border-2 border-orange-500">
        <h2 className="text-2xl text-orange-500 font-bold">
          Nossos Diferenciais
        </h2>
        <hr className="w-full border-orange-500" />
        <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {diferenciais.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="flex flex-col items-center gap-3 rounded-xl bg-white p-5 text-center shadow-2xl shadow-black"
            >
              <Icon className="h-10 w-10 text-orange-500" />
              <h3 className="text-lg font-bold">{title}</h3>
              <p className="text-sm text-orange-500">{description}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="m-5 p-7 flex flex-col items-center justify-center gap-3 bg-amber-100 rounded-xl border-2 border-orange-500">
        <h2 className="text-2xl text-orange-500 font-bold">
          Raízes Ofertas - Promoções da Semana.
        </h2>
        <hr />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {produtosOfertas.map((produto) => (
            <Card
              key={produto.id}
              image={produto.image}
              title={produto.title}
              description={produto.description}
              price={produto.price}
              onAddToCart={() => handleAddToCart(produto)}
            />
          ))}
        </div>
      </div>
      <UnidadeSelectorSection onAddToCart={handleAddToCart} />
      <DepoimentosSection depoimentos={depoimentos} />
    </div>
  );
};

export default Home;
