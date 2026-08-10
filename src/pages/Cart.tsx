import {
  AlertCircle,
  ArrowLeft,
  Banknote,
  CheckCircle2,
  CircleDollarSign,
  CreditCard,
  Minus,
  Plus,
  QrCode,
  Trash2,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import Button from "../components/Button";
import {
  limparCarrinho,
  obterCarrinho,
  salvarCarrinho,
  type CarrinhoItem,
} from "../data/carrinho";
import { CASHBACK_POR_COMPRA, creditarCoins, debitarCoins, obterSaldoCoins, validadeSaldo } from "../data/fidelidade";
import { salvarPedidoAtivo, type PedidoStatus } from "../data/pedidoAtivo";
import { obterUsuarioLogado, type Usuario } from "../data/usuario";
import {
  obterUnidadeSelecionada,
  salvarUnidadeSelecionada,
  unidades,
} from "../data/unidades";

type MetodoPagamento = "pix" | "dinheiro" | "cartao";

const formatPrice = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const metodosPagamento: {
  id: MetodoPagamento;
  label: string;
  descricao: string;
  icon: typeof QrCode;
}[] = [
  {
    id: "cartao",
    label: "Cartão de Crédito",
    descricao: "Parcelamento disponível",
    icon: CreditCard,
  },
  {
    id: "pix",
    label: "PIX",
    descricao: "Pagamento instantâneo",
    icon: QrCode,
  },
  {
    id: "dinheiro",
    label: "Dinheiro",
    descricao: "Pagar na retirada",
    icon: Banknote,
  },
];

const formatNumeroCartao = (value: string) =>
  value
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, "$1 ")
    .trim();

const formatValidadeCartao = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
};

const inputClass =
  "w-full rounded-md border border-orange-300 px-3 py-2 text-sm outline-none focus:border-orange-500";

const inputReadonlyClass = `${inputClass} cursor-default bg-amber-50 text-orange-900`;

const qrCodePixSimulado =
  "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=PIX-SIMULACAO-RAIZES-DO-NORDESTE";

const CUPONS: Record<string, number> = {
  NORDESTE10: 0.05,
  ANIVERSARIO15: 0.15,
};

const FORMA_PAGAMENTO_LABEL: Record<MetodoPagamento, string> = {
  pix: "PIX",
  cartao: "Cartão de Crédito",
  dinheiro: "Dinheiro",
};

const gerarNumeroPedido = () =>
  String(Math.floor(10_000_000 + Math.random() * 90_000_000));

const gerarTransacao = () =>
  `TXN-${Date.now()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

type SecaoPagamentoPixProps = {
  total: number;
  usuario: Usuario;
  className?: string;
};

const SecaoPagamentoPix = ({
  total,
  usuario,
  className = "",
}: SecaoPagamentoPixProps) => (
  <div
    className={`scroll-mt-5 rounded-xl bg-white p-5 shadow-2xl shadow-black ${className}`}
  >
    <h2 className="text-xl font-bold text-orange-800">Pagamento via PIX</h2>
    <p className="mt-1 text-sm text-orange-500">
      Escaneie o QR Code abaixo para concluir o pagamento
    </p>
    <hr className="my-4 border-orange-200" />

    <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
      <div className="flex flex-col items-center gap-2">
        <div className="rounded-lg border-2 border-orange-200 bg-white p-3">
          <img
            src={qrCodePixSimulado}
            alt="QR Code PIX simulado"
            className="h-44 w-44"
          />
        </div>
        <p className="text-center text-xs text-orange-400">
          QR Code de simulação — sem destino real
        </p>
      </div>

      <div className="flex w-full flex-col gap-3 sm:flex-1">
        <div className="rounded-lg bg-orange-50 px-4 py-3">
          <p className="text-sm text-orange-600">Valor a pagar</p>
          <p className="text-2xl font-bold text-orange-800">
            {formatPrice(total)}
          </p>
        </div>
        <p className="text-sm text-orange-500">
          Abra o app do seu banco, escaneie o código e confirme o pagamento. O
          pedido será liberado após a confirmação.
        </p>
      </div>
    </div>

    <hr className="my-4 border-orange-200" />

    <h3 className="text-lg font-bold text-orange-800">Seus dados</h3>
    <p className="mt-1 text-sm text-orange-500">
      Informações preenchidas automaticamente da sua conta
    </p>

    <div className="mt-4 flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label htmlFor="pix-nome" className="text-sm font-bold text-orange-800">
          Nome completo
        </label>
        <input
          id="pix-nome"
          type="text"
          readOnly
          value={usuario.nome}
          className={inputReadonlyClass}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="pix-email" className="text-sm font-bold text-orange-800">
          E-mail
        </label>
        <input
          id="pix-email"
          type="email"
          readOnly
          value={usuario.email}
          className={inputReadonlyClass}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="pix-nascimento"
          className="text-sm font-bold text-orange-800"
        >
          Data de nascimento
        </label>
        <input
          id="pix-nascimento"
          type="date"
          readOnly
          value={usuario.dataNascimento}
          className={inputReadonlyClass}
        />
      </div>
    </div>
  </div>
);

const Cart = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const cupomInicial = searchParams.get("cupom")?.trim().toUpperCase() ?? "";
  const cupomValidoInicial =
    cupomInicial in CUPONS ? cupomInicial : "";

  const usuario = obterUsuarioLogado();
  const [items, setItems] = useState<CarrinhoItem[]>(() => obterCarrinho() ?? []);
  const [unidadeId, setUnidadeId] = useState(() => obterUnidadeSelecionada());
  const [saldoAtual, setSaldoAtual] = useState(() =>
    obterSaldoCoins(usuario?.email ?? ""),
  );
  const [cupom, setCupom] = useState(cupomValidoInicial);
  const [cupomInvalido, setCupomInvalido] = useState(false);
  const [cupomAplicado, setCupomAplicado] = useState(!!cupomValidoInicial);
  const [cupomCodigoAplicado, setCupomCodigoAplicado] = useState(cupomValidoInicial);
  const [descontoCupomPercentual, setDescontoCupomPercentual] = useState(
    cupomValidoInicial ? CUPONS[cupomValidoInicial] : 0,
  );
  const [metodoPagamento, setMetodoPagamento] =
    useState<MetodoPagamento>("cartao");
  const [numeroCartao, setNumeroCartao] = useState("");
  const [nomeCartao, setNomeCartao] = useState("");
  const [validadeCartao, setValidadeCartao] = useState("");
  const [cvvCartao, setCvvCartao] = useState("");
  const [usarCoins, setUsarCoins] = useState(false);
  const [erroPagamento, setErroPagamento] = useState("");
  const [confirmacaoPixAberta, setConfirmacaoPixAberta] = useState(false);
  const pixMobileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    salvarCarrinho(items);
  }, [items]);

  useEffect(() => {
    if (metodoPagamento !== "pix" || items.length === 0) return;

    const isMobile = window.matchMedia("(max-width: 1023px)").matches;
    if (!isMobile) return;

    const timer = window.setTimeout(() => {
      pixMobileRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);

    return () => window.clearTimeout(timer);
  }, [metodoPagamento, items.length]);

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

  const descontoCupom = cupomAplicado
    ? subtotal * descontoCupomPercentual
    : 0;
  const subtotalComCupom = subtotal - descontoCupom;
  const descontoCoins = usarCoins
    ? Math.min(saldoAtual, subtotalComCupom)
    : 0;
  const total = Math.max(subtotalComCupom - descontoCoins, 0);
  const podeUsarCoins = !!usuario && saldoAtual > 0 && subtotal > 0;

  const handleUnidadeChange = (id: string) => {
    setUnidadeId(id);
    salvarUnidadeSelecionada(id);
  };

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

  const aplicarCupom = () => {
    const codigo = cupom.trim().toUpperCase();
    const percentual = CUPONS[codigo];

    if (!percentual) {
      setCupomInvalido(true);
      setCupomAplicado(false);
      setCupomCodigoAplicado("");
      setDescontoCupomPercentual(0);
      return;
    }

    setCupomInvalido(false);
    setCupomAplicado(true);
    setCupomCodigoAplicado(codigo);
    setDescontoCupomPercentual(percentual);
  };

  const validarCartao = (): string | null => {
    const digitos = numeroCartao.replace(/\D/g, "");
    if (digitos.length !== 16) {
      return "Informe o número do cartão completo (16 dígitos).";
    }
    if (!nomeCartao.trim()) {
      return "Informe o nome impresso no cartão.";
    }
    const validadeDigitos = validadeCartao.replace(/\D/g, "");
    if (validadeDigitos.length !== 4) {
      return "Informe a validade no formato MM/AA.";
    }
    const mes = Number(validadeDigitos.slice(0, 2));
    if (mes < 1 || mes > 12) {
      return "Mês de validade inválido.";
    }
    if (cvvCartao.length < 3) {
      return "Informe o CVV do cartão.";
    }
    return null;
  };

  const concluirPedido = () => {
    const pedido: PedidoStatus = {
      numeroPedido: gerarNumeroPedido(),
      transacao: gerarTransacao(),
      formaPagamento: FORMA_PAGAMENTO_LABEL[metodoPagamento],
      subtotal,
      totalPago: total,
      unidadeRetirada: unidadeAtual.nome,
      previsaoPreparo: "10 a 15 minutos",
      dataPedido: new Date().toLocaleString("pt-BR", {
        day: "2-digit",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
      itens: items.map(({ title, unitPrice, quantity, image }) => ({
        title,
        unitPrice,
        quantity,
        image,
      })),
    };

    if (usuario && descontoCoins > 0) {
      debitarCoins(usuario.email, descontoCoins);
    }

    if (usuario) {
      creditarCoins(usuario.email, CASHBACK_POR_COMPRA);
      setSaldoAtual(obterSaldoCoins(usuario.email));
    }

    salvarPedidoAtivo(pedido);
    limparCarrinho();
    setItems([]);
    navigate("/status", { state: pedido });
  };

  const finalizarPedido = () => {
    if (!usuario) {
      navigate("/register?redirect=/cart");
      return;
    }

    if (items.length === 0) return;

    setErroPagamento("");

    if (metodoPagamento === "cartao") {
      const erroCartao = validarCartao();
      if (erroCartao) {
        setErroPagamento(erroCartao);
        return;
      }
      concluirPedido();
      return;
    }

    if (metodoPagamento === "dinheiro") {
      concluirPedido();
      return;
    }

    if (metodoPagamento === "pix") {
      setConfirmacaoPixAberta(true);
    }
  };

  const confirmarPagamentoPix = () => {
    setConfirmacaoPixAberta(false);
    concluirPedido();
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

          {items.length > 0 && metodoPagamento === "pix" && usuario && (
            <SecaoPagamentoPix
              total={total}
              usuario={usuario}
              className="hidden lg:block"
            />
          )}

          {items.length > 0 && metodoPagamento === "cartao" && (
            <div className="rounded-xl bg-white p-5 shadow-2xl shadow-black">
              <h2 className="text-xl font-bold text-orange-800">
                Dados do cartão
              </h2>
              <p className="mt-1 text-sm text-orange-500">
                Aceitamos as principais bandeiras de crédito
              </p>
              <hr className="my-4 border-orange-200" />

              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="numero-cartao"
                    className="text-sm font-bold text-orange-800"
                  >
                    Número do cartão{" "}
                    <span className="text-red-500" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    id="numero-cartao"
                    type="text"
                    inputMode="numeric"
                    autoComplete="cc-number"
                    value={numeroCartao}
                    onChange={(e) =>
                      setNumeroCartao(formatNumeroCartao(e.target.value))
                    }
                    placeholder="0000 0000 0000 0000"
                    className={inputClass}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="nome-cartao"
                    className="text-sm font-bold text-orange-800"
                  >
                    Nome no cartão{" "}
                    <span className="text-red-500" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    id="nome-cartao"
                    type="text"
                    autoComplete="cc-name"
                    value={nomeCartao}
                    onChange={(e) => setNomeCartao(e.target.value.toUpperCase())}
                    placeholder="COMO IMPRESSO NO CARTÃO"
                    className={`${inputClass} uppercase`}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="validade-cartao"
                      className="text-sm font-bold text-orange-800"
                    >
                      Validade{" "}
                      <span className="text-red-500" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <input
                      id="validade-cartao"
                      type="text"
                      inputMode="numeric"
                      autoComplete="cc-exp"
                      value={validadeCartao}
                      onChange={(e) =>
                        setValidadeCartao(formatValidadeCartao(e.target.value))
                      }
                      placeholder="MM/AA"
                      className={inputClass}
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="cvv-cartao"
                      className="text-sm font-bold text-orange-800"
                    >
                      CVV{" "}
                      <span className="text-red-500" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <input
                      id="cvv-cartao"
                      type="text"
                      inputMode="numeric"
                      autoComplete="cc-csc"
                      value={cvvCartao}
                      onChange={(e) =>
                        setCvvCartao(e.target.value.replace(/\D/g, "").slice(0, 4))
                      }
                      placeholder="123"
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
            </div>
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
            {descontoCupom > 0 && (
              <div className="flex justify-between text-green-700">
                <span>Desconto cupom ({cupomCodigoAplicado})</span>
                <span className="font-medium">
                  - {formatPrice(descontoCupom)}
                </span>
              </div>
            )}
            {descontoCoins > 0 && (
              <div className="flex justify-between text-green-700">
                <span>Desconto CoinsRaízes</span>
                <span className="font-medium">
                  - {formatPrice(descontoCoins)}
                </span>
              </div>
            )}
            <div className="flex justify-between border-t border-orange-100 pt-2">
              <span className="text-lg font-bold text-orange-800">Total</span>
              <span className="text-xl font-bold text-orange-500">
                {formatPrice(total)}
              </span>
            </div>
          </div>

          {usuario && (
            <div className="mt-5 flex flex-col gap-3 rounded-lg border border-orange-200 bg-orange-50 p-4">
              <div className="flex items-center gap-2">
                <CircleDollarSign className="h-5 w-5 text-green-600" />
                <span className="text-sm font-bold text-orange-800">
                  CoinsRaízes
                </span>
              </div>
              <p className="text-sm text-orange-700">
                Saldo disponível:{" "}
                <span className="font-bold">{formatPrice(saldoAtual)}</span>
              </p>
              <p className="text-xs text-orange-500">
                Ganhe {formatPrice(CASHBACK_POR_COMPRA)} de cashback a cada
                compra finalizada.
              </p>
              <label
                className={`flex cursor-pointer items-start gap-2 text-sm text-orange-800 ${
                  !podeUsarCoins ? "cursor-not-allowed opacity-50" : ""
                }`}
              >
                <input
                  type="checkbox"
                  checked={usarCoins}
                  disabled={!podeUsarCoins}
                  onChange={(e) => setUsarCoins(e.target.checked)}
                  className="mt-0.5 rounded border-orange-300 text-orange-600 focus:ring-orange-500 disabled:cursor-not-allowed"
                />
                <span>
                  Usar CoinsRaízes neste pedido
                  {usarCoins && descontoCoins > 0 && (
                    <span className="mt-1 block text-xs text-green-700">
                      Desconto de {formatPrice(descontoCoins)} aplicado
                    </span>
                  )}
                </span>
              </label>
              <p className="text-xs text-orange-400">
                Saldo válido até {validadeSaldo}.{" "}
                <Link
                  to="/loyalty"
                  className="font-bold text-orange-500 underline transition-colors hover:text-orange-800"
                >
                  Ver fidelidade
                </Link>
              </p>
            </div>
          )}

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
                onChange={(e) => {
                  setCupom(e.target.value.toUpperCase());
                  setCupomInvalido(false);
                  setCupomAplicado(false);
                  setCupomCodigoAplicado("");
                  setDescontoCupomPercentual(0);
                }}
                placeholder="CÓDIGO"
                className="flex-1 rounded-md border border-orange-300 px-3 py-2 text-sm uppercase outline-none focus:border-orange-500"
              />
              <button
                type="button"
                onClick={aplicarCupom}
                className="rounded-md bg-orange-100 px-4 py-2 text-sm font-bold text-orange-500 transition-colors hover:bg-orange-200"
              >
                Aplicar
              </button>
            </div>
            {cupomAplicado && (
              <div className="flex items-start gap-2 rounded-lg border border-green-300 bg-green-50 px-4 py-3 text-sm text-green-700">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <p>
                  Cupom {cupomCodigoAplicado} aplicado! Você ganhou{" "}
                  {descontoCupomPercentual * 100}% de desconto.
                </p>
              </div>
            )}
            {cupomInvalido && (
              <div className="flex items-start gap-2 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <p>Código de cupom inválido. Verifique e tente novamente.</p>
              </div>
            )}
            <p className="text-xs text-orange-400">
              Experimente: NORDESTE10 (5% de desconto)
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
              onChange={(e) => handleUnidadeChange(e.target.value)}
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

          <div className="mt-5 flex flex-col gap-2">
            <span className="text-sm font-bold text-orange-800">
              Forma de pagamento{" "}
              <span className="text-red-500" aria-hidden="true">
                *
              </span>
            </span>
            <div className="flex flex-col gap-2">
              {metodosPagamento.map((metodo) => {
                const Icon = metodo.icon;
                const selecionado = metodoPagamento === metodo.id;

                return (
                  <button
                    key={metodo.id}
                    type="button"
                    aria-pressed={selecionado}
                    onClick={() => setMetodoPagamento(metodo.id)}
                    className={`flex items-center gap-3 rounded-md border px-3 py-3 text-left text-sm transition-colors ${
                      selecionado
                        ? "border-orange-500 bg-orange-50"
                        : "border-orange-300 hover:bg-orange-50"
                    }`}
                  >
                    <Icon className="h-5 w-5 shrink-0 text-orange-500" />
                    <div>
                      <p className="font-bold text-orange-800">
                        {metodo.label}
                      </p>
                      <p className="text-xs text-orange-400">
                        {metodo.descricao}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-orange-400">
              {metodoPagamento === "pix" &&
                "Escaneie o QR Code abaixo para pagar com PIX."}
              {metodoPagamento === "dinheiro" &&
                "Tenha o valor exato para facilitar o atendimento."}
              {metodoPagamento === "cartao" &&
                "Aceitamos as principais bandeiras de crédito."}
            </p>
          </div>

          {items.length > 0 && metodoPagamento === "pix" && usuario && (
            <div ref={pixMobileRef} className="mt-4 lg:hidden">
              <SecaoPagamentoPix total={total} usuario={usuario} />
            </div>
          )}

          {items.length > 0 && !usuario && (
            <div className="mt-5 rounded-lg border border-orange-300 bg-orange-50 px-4 py-3 text-sm text-orange-700">
              <p className="font-bold">Cadastro necessário</p>
              <p className="mt-1">
                Crie uma conta ou faça login para finalizar o pedido.
              </p>
              <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                <Link
                  to="/register?redirect=/cart"
                  className="rounded-md bg-orange-500 px-4 py-2 text-center text-sm font-bold text-white transition-colors hover:bg-orange-800"
                >
                  Criar conta
                </Link>
                <Link
                  to="/login?redirect=/cart"
                  className="rounded-md border border-orange-300 bg-white px-4 py-2 text-center text-sm font-bold text-orange-600 transition-colors hover:bg-orange-50"
                >
                  Entrar
                </Link>
              </div>
            </div>
          )}

          {erroPagamento && (
            <p
              role="alert"
              className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {erroPagamento}
            </p>
          )}

          <div className="mt-6">
            <Button
              text={usuario ? "Finalizar Pedido" : "Cadastre-se para finalizar"}
              disabled={items.length === 0}
              onClick={finalizarPedido}
              className="bg-orange-500 text-white hover:bg-orange-800 disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>
        </div>
      </div>

      {confirmacaoPixAberta && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <button
            type="button"
            className="absolute inset-0"
            onClick={() => setConfirmacaoPixAberta(false)}
            aria-label="Fechar confirmação de pagamento"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirmacao-pix-titulo"
            className="relative z-10 w-full max-w-md rounded-xl border-2 border-orange-500 bg-amber-100 p-6 shadow-2xl shadow-black"
          >
            <h3
              id="confirmacao-pix-titulo"
              className="text-xl font-bold text-orange-800"
            >
              Confirmação de pagamento
            </h3>
            <p className="mt-3 text-sm text-orange-700">
              Você realizou o pagamento via PIX no valor de{" "}
              <span className="font-bold">{formatPrice(total)}</span>?
            </p>
            <p className="mt-2 text-xs text-orange-500">
              Confirme somente após concluir o pagamento no app do seu banco.
            </p>
            <div className="mt-6 flex flex-col gap-2">
              <Button
                text="Confirmar"
                onClick={confirmarPagamentoPix}
                className="bg-orange-500 text-white hover:bg-orange-800"
              />
              <button
                type="button"
                onClick={() => setConfirmacaoPixAberta(false)}
                className="w-full rounded-md border border-orange-300 bg-white px-4 py-2 text-sm font-bold text-orange-600 transition-colors hover:bg-orange-50"
              >
                Ainda não paguei
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
