import { AlertCircle, ArrowLeft, Minus, Plus, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Button from "../components/Button";
import { unidades } from "../data/unidades";

type CartItem = {
  id: string;
  image: string;
  title: string;
  category: string;
  unitPrice: number;
  quantity: number;
};

const formatPrice = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const initialItems: CartItem[] = [
  {
    id: "carne-de-sol",
    image:
      "https://i.panelinha.com.br/i1/bk-8335-cp-2019-01-03-11389.webp",
    title: "Carne de Sol",
    category: "Comidas Típicas",
    unitPrice: 45,
    quantity: 1,
  },
];

const Cart = () => {
  const [items, setItems] = useState<CartItem[]>(initialItems);
  const [unidadeId, setUnidadeId] = useState(unidades[0].id);
  const [cupom, setCupom] = useState("");

  const unidadeAtual =
    unidades.find((unidade) => unidade.id === unidadeId) ?? unidades[0];

  const cardapioIds = useMemo(
    () => new Set(unidadeAtual.cardapio.map((produto) => produto.id)),
    [unidadeAtual],
  );

  const totalItens = items.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = items.reduce(
    (acc, item) => acc + item.unitPrice * item.quantity,
    0,
  );

  const atualizarQuantidade = (id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(1, item.quantity + delta) }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const removerItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div>
      <div className="m-5 flex flex-col gap-2 rounded-xl border-2 border-orange-500 bg-amber-100 p-7">
        <h1 className="text-2xl font-bold text-orange-800">
          Meu Carrinho{" "}
          <span className="text-orange-500">
            ({totalItens} {totalItens === 1 ? "item" : "itens"})
          </span>
        </h1>
      </div>

      <div className="m-5 grid grid-cols-1 gap-6 rounded-xl border-2 border-orange-500 bg-amber-100 p-7 lg:grid-cols-3">
        <div className="flex flex-col gap-4 lg:col-span-2">
          {items.length === 0 ? (
            <div className="rounded-xl bg-white p-8 text-center shadow-2xl shadow-black">
              <p className="text-lg font-bold text-orange-800">
                Seu carrinho está vazio
              </p>
              <p className="mt-2 text-sm text-orange-500">
                Adicione produtos do cardápio para continuar
              </p>
              <Link
                to="/#menu"
                className="mt-4 inline-flex items-center gap-2 font-bold text-orange-500 transition-colors hover:text-orange-800"
              >
                <ArrowLeft className="h-4 w-4" />
                Ver cardápio
              </Link>
            </div>
          ) : (
            items.map((item) => {
              const indisponivel = !cardapioIds.has(item.id);
              const subtotalItem = item.unitPrice * item.quantity;

              return (
                <div key={item.id} className="flex flex-col gap-3">
                  <div className="relative flex flex-col gap-4 rounded-xl bg-white p-4 shadow-2xl shadow-black sm:flex-row sm:items-center">
                    <button
                      type="button"
                      aria-label={`Remover ${item.title}`}
                      onClick={() => removerItem(item.id)}
                      className="absolute right-3 top-3 rounded-full p-1 text-orange-400 transition-colors hover:bg-orange-50 hover:text-orange-600"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>

                    <div className="h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-orange-100">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="flex flex-1 flex-col gap-3">
                      <div>
                        <h3 className="text-lg font-bold">{item.title}</h3>
                        <p className="text-sm text-orange-500">
                          {item.category}
                        </p>
                        <p className="text-sm text-orange-400">
                          {formatPrice(item.unitPrice)} / un
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            aria-label="Diminuir quantidade"
                            onClick={() => atualizarQuantidade(item.id, -1)}
                            className="flex h-8 w-8 items-center justify-center rounded-md border border-orange-300 text-orange-500 transition-colors hover:bg-orange-50"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="min-w-6 text-center font-bold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label="Aumentar quantidade"
                            onClick={() => atualizarQuantidade(item.id, 1)}
                            className="flex h-8 w-8 items-center justify-center rounded-md border border-orange-300 text-orange-500 transition-colors hover:bg-orange-50"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>

                        <p className="text-lg font-bold text-orange-800">
                          {formatPrice(subtotalItem)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {indisponivel && (
                    <div className="flex items-start gap-2 rounded-lg border border-orange-300 bg-orange-50 px-4 py-3 text-sm text-orange-700">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <p>
                        Item indisponível para esta unidade no momento.{" "}
                        <button
                          type="button"
                          onClick={() => removerItem(item.id)}
                          className="font-bold underline transition-colors hover:text-orange-900"
                        >
                          Remover
                        </button>
                      </p>
                    </div>
                  )}
                </div>
              );
            })
          )}

          {items.length > 0 && (
            <Link
              to="/#menu"
              className="inline-flex items-center gap-2 self-start font-bold text-orange-500 transition-colors hover:text-orange-800"
            >
              <ArrowLeft className="h-4 w-4" />
              Continuar comprando
            </Link>
          )}
        </div>

        <div className="h-fit rounded-xl bg-white p-5 shadow-2xl shadow-black lg:sticky lg:top-5">
          <h2 className="text-xl font-bold text-orange-800">
            Resumo do Pedido
          </h2>
          <hr className="my-4 border-orange-200" />

          <div className="flex flex-col gap-2 text-sm">
            <div className="flex justify-between">
              <span className="text-orange-600">Subtotal</span>
              <span className="font-medium">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between border-t border-orange-100 pt-2">
              <span className="text-lg font-bold text-orange-800">Total</span>
              <span className="text-xl font-bold text-orange-500">
                {formatPrice(subtotal)}
              </span>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-2">
            <label
              htmlFor="cupom"
              className="text-sm font-bold text-orange-800"
            >
              Cupom de desconto
            </label>
            <div className="flex gap-2">
              <input
                id="cupom"
                type="text"
                value={cupom}
                onChange={(e) => setCupom(e.target.value.toUpperCase())}
                placeholder="CÓDIGO"
                className="flex-1 rounded-md border border-orange-300 px-3 py-2 text-sm uppercase outline-none focus:border-orange-500"
              />
              <button
                type="button"
                className="rounded-md bg-orange-100 px-4 py-2 text-sm font-bold text-orange-500 transition-colors hover:bg-orange-200"
              >
                Aplicar
              </button>
            </div>
            <p className="text-xs text-orange-400">
              Experimente: NORDESTE10 · FEIRAJUNINA
            </p>
          </div>

          <div className="mt-5 flex flex-col gap-2">
            <label
              htmlFor="unidade"
              className="text-sm font-bold text-orange-800"
            >
              Unidade de retirada{" "}
              <span className="text-red-500" aria-hidden="true">
                *
              </span>
            </label>
            <select
              id="unidade"
              value={unidadeId}
              onChange={(e) => setUnidadeId(e.target.value)}
              className="rounded-md border border-orange-300 px-3 py-2 text-sm outline-none focus:border-orange-500"
            >
              {unidades.map((unidade) => (
                <option key={unidade.id} value={unidade.id}>
                  {unidade.nome}
                </option>
              ))}
            </select>
            <p className="text-xs text-orange-400">{unidadeAtual.endereco}</p>
          </div>

          <div className="mt-6">
            <Button
              text="Finalizar Pedido"
              disabled={items.length === 0}
              className="bg-orange-500 text-white hover:bg-orange-800 disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
