import { useState } from "react";
import { MapPin } from "lucide-react";
import Card from "./Card";
import { unidades } from "../data/unidades";

const UnidadeSelectorSection = () => {
  const [unidadeSelecionada, setUnidadeSelecionada] = useState(unidades[0].id);

  const unidadeAtual =
    unidades.find((unidade) => unidade.id === unidadeSelecionada) ?? unidades[0];

  return (
    <div id="menu" className="m-5 flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-orange-500 bg-amber-100 p-7">
      <h2 className="text-2xl font-bold text-orange-500">
        Escolha sua unidade
      </h2>
      <p className="text-center text-sm text-orange-600">
        O cardápio varia de acordo com a unidade selecionada
      </p>
      <hr className="w-full border-orange-500" />

      <div className="grid w-full grid-cols-1 gap-3 md:grid-cols-3">
        {unidades.map((unidade) => {
          const selecionada = unidade.id === unidadeSelecionada;

          return (
            <button
              key={unidade.id}
              type="button"
              onClick={() => setUnidadeSelecionada(unidade.id)}
              className={`flex flex-col items-start gap-2 rounded-xl p-4 text-left transition-all duration-300 ${
                selecionada
                  ? "bg-orange-500 text-white shadow-2xl shadow-black"
                  : "bg-white text-orange-500 shadow-md hover:bg-orange-50"
              }`}
            >
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 shrink-0" />
                <span className="font-bold">{unidade.nome}</span>
              </div>
              <span
                className={`text-sm ${selecionada ? "text-orange-100" : "text-orange-400"}`}
              >
                {unidade.endereco}
              </span>
            </button>
          );
        })}
      </div>

      <h3 className="mt-4 text-xl font-bold text-orange-500">
        Cardápio — {unidadeAtual.nome}
      </h3>
      <hr className="w-full border-orange-500" />

      <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {unidadeAtual.cardapio.map((produto) => (
          <Card
            key={produto.id}
            image={produto.image}
            title={produto.title}
            description={produto.description}
            price={produto.price}
          />
        ))}
      </div>
    </div>
  );
};

export default UnidadeSelectorSection;
