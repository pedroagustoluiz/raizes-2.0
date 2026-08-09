import { ChefHat, Leaf, MapPin, Truck } from "lucide-react";
import Button from "../components/Button";
import Card from "../components/Card";
import DepoimentosSection from "../components/DepoimentosSection";
import UnidadeSelectorSection from "../components/UnidadeSelectorSection";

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
  return (
    <div>
      <div className="m-5 p-7 flex flex-col items-center justify-center gap-3 bg-linear-to-l from-orange-500 to-orange-800 text-white rounded-xl">
        <h1 className="text-2xl font-bold">Bem vindo ao Raízes do Nordeste</h1>
        <p className="font-bold text-shadow-black">
          Produtos típicos direto do coração do Nordeste
        </p>

        <Button
          text="Ver produtos ➔"
          className="bg-white text-orange-500 hover:bg-orange-500 hover:text-white"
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
          Raízes Ofertas - Promocões da Semana.
        </h2>
        <hr />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <Card
            image="https://i.panelinha.com.br/i1/bk-8335-cp-2019-01-03-11389.webp"
            title="Carne de Sol"
            description="Descrição do produto"
            price="R$ 100,00"
          />
          <Card
            image="https://espaconatelie.com.br/wp-content/uploads/2025/02/receita-do-acaraje.jpg"
            title="Acarajé"
            description="Descrição do produto"
            price="R$ 100,00"
          />
          <Card
            image="https://www.estadao.com.br/resizer/v2/DS6BKZ55RJCBJMZ73ZXTNYYZSI.jpeg?quality=80&auth=b71b6cc749a93323e6ef03548fb88e1810d1b4f1783cd7f433891ef07503eb8d&width=720&height=410&smart=true"
            title="Baião de Dois"
            description="Descrição do produto"
            price="R$ 100,00"
          />
          <Card
            title="Cuscuz nordestino"
            image="https://irp.cdn-website.com/33406c6e/dms3rep/multi/opt/cuscuz-nordestino-640w.jpg"
            description="Descrição do produto"
            price="R$ 100,00"
          />
          <Card
            title="Tapioca"
            image="https://saintclairebakery.com.br/wp-content/uploads/2023/08/tapioca-2472281_1280-min.jpg"
            description="Descrição do produto"
            price="R$ 100,00"
          />
          <Card
            title="Cocada"
            image="https://www.nacozinhadahelo.com.br/wp-content/uploads/2025/06/cocada-branca-acucarada.jpg"
            description="Descrição do produto"
            price="R$ 100,00"
          />
        </div>
      </div>
      <UnidadeSelectorSection />
      <DepoimentosSection depoimentos={depoimentos} />
    </div>
  );
};

export default Home;
