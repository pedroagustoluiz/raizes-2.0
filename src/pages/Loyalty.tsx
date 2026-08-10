import { Cake, CircleDollarSign, Info, Tag } from "lucide-react";
import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CASHBACK_POR_COMPRA, obterSaldoCoins, validadeSaldo } from "../data/fidelidade";
import { obterUsuarioLogado } from "../data/usuario";

const CUPOM_ANIVERSARIO = "ANIVERSARIO15";

const formatPrice = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const linkButtonPrimaryClass =
  "block w-full cursor-pointer rounded-md bg-orange-800 px-4 py-2 text-center font-bold uppercase text-white transition-all duration-300 hover:bg-orange-500";

const Loyalty = () => {
  const navigate = useNavigate();
  const usuario = obterUsuarioLogado();
  const saldo = obterSaldoCoins(usuario?.email ?? "");

  useEffect(() => {
    if (!usuario) {
      navigate("/login?redirect=/loyalty", { replace: true });
    }
  }, [usuario, navigate]);

  if (!usuario) return null;

  return (
    <div>
      <div className="m-5 flex flex-col items-center gap-2 rounded-xl border-2 border-orange-500 bg-amber-100 p-7">
        <h1 className="text-3xl font-bold text-orange-800">Fidelidade</h1>
        <p className="text-sm text-orange-600">
          Olá, <span className="font-bold">{usuario.nome}</span>!
        </p>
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
              Ganhe {formatPrice(CASHBACK_POR_COMPRA)} de cashback a cada compra
              finalizada e utilize suas CoinsRaízes em pedidos futuros!
            </p>
            <p className="mt-4 text-sm text-orange-800">
              Seu saldo atual é:{" "}
              <span className="font-bold">{formatPrice(saldo)}</span> de{" "}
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
              <Link
                to={`/cart?cupom=${CUPOM_ANIVERSARIO}`}
                className={linkButtonPrimaryClass}
              >
                Aplicar Cupom
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Loyalty;
