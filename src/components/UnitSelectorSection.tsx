import { useState } from "react";
import { MapPin } from "lucide-react";
import Card from "./Card";
import { units, saveSelectedUnit, getSelectedUnit, type Product } from "../data/units";

type UnitSelectorSectionProps = {
  onAddToCart?: (product: Product) => void;
};

const UnitSelectorSection = ({ onAddToCart }: UnitSelectorSectionProps) => {
  const [selectedUnitId, setSelectedUnitId] = useState(() => getSelectedUnit());

  const selectUnit = (id: string) => {
    setSelectedUnitId(id);
    saveSelectedUnit(id);
  };

  const currentUnit =
    units.find((unit) => unit.id === selectedUnitId) ?? units[0];

  return (
    <div id="menu" className="m-5 flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-orange-500 bg-amber-100 p-7">
      <h2 className="text-2xl font-bold text-orange-500">
        Escolha sua unidade
      </h2>
      <p className="text-center text-sm text-orange-600">
        O cardápio varia de acordo com a unidade selecionada
      </p>
      <hr className="w-full border-orange-500" />

      <div id="unidades" className="grid w-full grid-cols-1 gap-3 md:grid-cols-3">
        {units.map((unit) => {
          const isSelected = unit.id === selectedUnitId;

          return (
            <button
              key={unit.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => selectUnit(unit.id)}
              className={`flex flex-col items-start gap-2 rounded-xl p-4 text-left transition-all duration-300 ${
                isSelected
                  ? "bg-orange-500 text-white shadow-2xl shadow-black"
                  : "bg-white text-orange-500 shadow-md hover:bg-orange-50"
              }`}
            >
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 shrink-0" />
                <span className="font-bold">{unit.name}</span>
              </div>
              <span
                className={`text-sm ${isSelected ? "text-orange-100" : "text-orange-400"}`}
              >
                {unit.address}
              </span>
            </button>
          );
        })}
      </div>

      <h3 className="mt-4 text-xl font-bold text-orange-500">
        Cardápio — {currentUnit.name}
      </h3>
      <hr className="w-full border-orange-500" />

      <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {currentUnit.menu.map((product) => (
          <Card
            key={product.id}
            image={product.image}
            title={product.title}
            description={product.description}
            price={product.price}
            onAddToCart={onAddToCart ? () => onAddToCart(product) : undefined}
          />
        ))}
      </div>
    </div>
  );
};

export default UnitSelectorSection;
