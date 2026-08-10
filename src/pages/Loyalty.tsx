import { Cake, CircleDollarSign, Info, Tag } from "lucide-react";
import Button from "../components/Button";

const formatPrice = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const saldoCashback = 0;
const validadeSaldo = "31 de dezembro de 2026";

const Loyalty = () => {
  return (
    <div>
      <div className="m-5 flex flex-col items-center gap-2 rounded-xl border-2 border-orange-500 bg-amber-100 p-7">
        <h1 className="text-3xl font-bold text-orange-800">Fidelidade</h1>
      </div>

      <div className="m-5 flex flex-col gap-6 rounded-xl border-2 border-orange-500 bg-amber-100 p-7">
        <section className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <CircleDollarSign className="h-6 w-6 text-green-600" />
            <h2 className="text-xl font-bold text-orange-800">
              Saldo CashBack (CoinsRaízes)
            </h2>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-2xl shadow-black">
            <p className="text-sm text-orange-600">
              Ganhe até 15% de cashback em compras e utilize suas CoinsRaízes
              como quiser em todo o app-site-totem!
            </p>
            <p className="mt-4 text-sm text-orange-800">
              Seu saldo atual é:{" "}
              <span className="font-bold">{formatPrice(saldoCashback)}</span> de{" "}
              <span className="font-bold">CoinsRaízes.</span>
            </p>
            <div className="mt-3 flex items-center gap-2 text-sm text-orange-500">
              <Info className="h-4 w-4 shrink-0" />
              <span>Saldo válido até {validadeSaldo}.</span>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <Tag className="h-6 w-6 text-orange-500" />
            <h2 className="text-xl font-bold text-orange-800">Cupons</h2>
          </div>

          <div className="flex flex-col items-center gap-3 rounded-xl bg-white p-8 text-center shadow-2xl shadow-black">
            <Cake className="h-10 w-10 text-orange-500" />
            <p className="text-lg font-bold text-orange-800">
              Mês do seu Aniversário!
            </p>
            <p className="font-bold text-orange-800">
              15% de desconto para celebrar com a gente.
            </p>
            <div className="mt-2 w-full max-w-xs">
              <Button
                text="Aplicar Cupom"
                className="bg-orange-800 text-white hover:bg-orange-500"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Loyalty;
