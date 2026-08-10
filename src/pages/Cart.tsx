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
  clearCart,
  getCart,
  saveCart,
  type CartItem,
} from "../data/cart";
import { CASHBACK_PER_ORDER, creditCoins, debitCoins, getCoinsBalance, balanceValidUntil } from "../data/loyalty";
import { saveActiveOrder, type OrderStatus } from "../data/activeOrder";
import { getLoggedInUser, type User } from "../data/user";
import {
  getSelectedUnit,
  saveSelectedUnit,
  units,
} from "../data/units";

type PaymentMethod = "pix" | "card" | "cash";

const formatPrice = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const paymentMethods: {
  id: PaymentMethod;
  label: string;
  description: string;
  icon: typeof QrCode;
}[] = [
  {
    id: "card",
    label: "Cartão de Crédito",
    description: "Parcelamento disponível",
    icon: CreditCard,
  },
  {
    id: "pix",
    label: "PIX",
    description: "Pagamento instantâneo",
    icon: QrCode,
  },
  {
    id: "cash",
    label: "Dinheiro",
    description: "Pagar na retirada",
    icon: Banknote,
  },
];

const formatCardNumber = (value: string) =>
  value
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, "$1 ")
    .trim();

const formatCardExpiry = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
};

const inputClass =
  "w-full rounded-md border border-orange-300 px-3 py-2 text-sm outline-none focus:border-orange-500";

const inputReadonlyClass = `${inputClass} cursor-default bg-amber-50 text-orange-900`;

const simulatedPixQrCode =
  "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=PIX-SIMULACAO-RAIZES-DO-NORDESTE";

const COUPONS = {
  NORDESTE10: 0.05,
  ANIVERSARIO15: 0.15,
} as const;

type CouponCode = keyof typeof COUPONS;

const isCouponCode = (code: string): code is CouponCode =>
  code in COUPONS;

const getCouponDiscount = (code: string): number =>
  isCouponCode(code) ? COUPONS[code] : 0;

const PAYMENT_METHOD_LABEL: Record<PaymentMethod, string> = {
  pix: "PIX",
  card: "Cartão de Crédito",
  cash: "Dinheiro",
};

const generateOrderNumber = () =>
  String(Math.floor(10_000_000 + Math.random() * 90_000_000));

const generateTransaction = () =>
  `TXN-${Date.now()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

type PixPaymentSectionProps = {
  total: number;
  user: User;
  className?: string;
};

const PixPaymentSection = ({
  total,
  user,
  className = "",
}: PixPaymentSectionProps) => (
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
            src={simulatedPixQrCode}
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
          value={user.name}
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
          value={user.email}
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
          value={user.birthDate}
          className={inputReadonlyClass}
        />
      </div>
    </div>
  </div>
);

const Cart = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialCoupon = searchParams.get("coupon")?.trim().toUpperCase() ?? "";
  const validInitialCoupon = isCouponCode(initialCoupon) ? initialCoupon : "";

  const user = getLoggedInUser();
  const [items, setItems] = useState<CartItem[]>(() => getCart() ?? []);
  const [unitId, setUnitId] = useState(() => getSelectedUnit());
  const [currentBalance, setCurrentBalance] = useState(() =>
    getCoinsBalance(user?.email ?? ""),
  );
  const [coupon, setCoupon] = useState(validInitialCoupon);
  const [couponInvalid, setCouponInvalid] = useState(false);
  const [couponApplied, setCouponApplied] = useState(!!validInitialCoupon);
  const [appliedCouponCode, setAppliedCouponCode] = useState(validInitialCoupon);
  const [couponDiscountPercent, setCouponDiscountPercent] = useState(() =>
    getCouponDiscount(validInitialCoupon),
  );
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>("card");
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [useCoins, setUseCoins] = useState(false);
  const [paymentError, setPaymentError] = useState("");
  const [pixConfirmationOpen, setPixConfirmationOpen] = useState(false);
  const pixMobileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    saveCart(items);
  }, [items]);

  useEffect(() => {
    if (paymentMethod !== "pix" || items.length === 0) return;

    const isMobile = window.matchMedia("(max-width: 1023px)").matches;
    if (!isMobile) return;

    const timer = window.setTimeout(() => {
      pixMobileRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);

    return () => window.clearTimeout(timer);
  }, [paymentMethod, items.length]);

  const currentUnit =
    units.find((unit) => unit.id === unitId) ?? units[0];

  const menuProductIds = useMemo(
    () => new Set(currentUnit.menu.map((product) => product.id)),
    [currentUnit],
  );

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = items.reduce(
    (acc, item) => acc + item.unitPrice * item.quantity,
    0,
  );

  const couponDiscount = couponApplied
    ? subtotal * couponDiscountPercent
    : 0;
  const subtotalAfterCoupon = subtotal - couponDiscount;
  const coinsDiscount = useCoins
    ? Math.min(currentBalance, subtotalAfterCoupon)
    : 0;
  const total = Math.max(subtotalAfterCoupon - coinsDiscount, 0);
  const canUseCoins = !!user && currentBalance > 0 && subtotal > 0;

  const handleUnitChange = (id: string) => {
    setUnitId(id);
    saveSelectedUnit(id);
  };

  const updateQuantity = (id: string, delta: number) => {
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

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const applyCoupon = () => {
    const code = coupon.trim().toUpperCase();
    const percent = getCouponDiscount(code);

    if (!percent) {
      setCouponInvalid(true);
      setCouponApplied(false);
      setAppliedCouponCode("");
      setCouponDiscountPercent(0);
      return;
    }

    setCouponInvalid(false);
    setCouponApplied(true);
    setAppliedCouponCode(code);
    setCouponDiscountPercent(percent);
  };

  const validateCard = (): string | null => {
    const digits = cardNumber.replace(/\D/g, "");
    if (digits.length !== 16) {
      return "Informe o número do cartão completo (16 dígitos).";
    }
    if (!cardName.trim()) {
      return "Informe o nome impresso no cartão.";
    }
    const expiryDigits = cardExpiry.replace(/\D/g, "");
    if (expiryDigits.length !== 4) {
      return "Informe a validade no formato MM/AA.";
    }
    const month = Number(expiryDigits.slice(0, 2));
    if (month < 1 || month > 12) {
      return "Mês de validade inválido.";
    }
    if (cardCvv.length < 3) {
      return "Informe o CVV do cartão.";
    }
    return null;
  };

  const completeOrder = () => {
    const order: OrderStatus = {
      orderNumber: generateOrderNumber(),
      transaction: generateTransaction(),
      paymentMethod: PAYMENT_METHOD_LABEL[paymentMethod],
      subtotal,
      totalPaid: total,
      pickupUnit: currentUnit.name,
      prepTimeEstimate: "10 a 15 minutos",
      orderDate: new Date().toLocaleString("pt-BR", {
        day: "2-digit",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
      items: items.map(({ title, unitPrice, quantity, image }) => ({
        title,
        unitPrice,
        quantity,
        image,
      })),
    };

    if (user && coinsDiscount > 0) {
      debitCoins(user.email, coinsDiscount);
    }

    if (user) {
      creditCoins(user.email, CASHBACK_PER_ORDER);
      setCurrentBalance(getCoinsBalance(user.email));
    }

    saveActiveOrder(order);
    clearCart();
    setItems([]);
    navigate("/status", { state: order });
  };

  const finalizeOrder = () => {
    if (!user) {
      navigate("/register?redirect=/cart");
      return;
    }

    if (items.length === 0) return;

    setPaymentError("");

    if (paymentMethod === "card") {
      const cardError = validateCard();
      if (cardError) {
        setPaymentError(cardError);
        return;
      }
      completeOrder();
      return;
    }

    if (paymentMethod === "cash") {
      completeOrder();
      return;
    }

    if (paymentMethod === "pix") {
      setPixConfirmationOpen(true);
    }
  };

  const confirmPixPayment = () => {
    setPixConfirmationOpen(false);
    completeOrder();
  };

  return (
    <div>
      <div className="m-5 flex flex-col gap-2 rounded-xl border-2 border-orange-500 bg-amber-100 p-7">
        <h1 className="text-2xl font-bold text-orange-800">
          Meu Carrinho{" "}
          <span className="text-orange-500">
            ({totalItems} {totalItems === 1 ? "item" : "itens"})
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
              const unavailable = !menuProductIds.has(item.id);
              const itemSubtotal = item.unitPrice * item.quantity;

              return (
                <div key={item.id} className="flex flex-col gap-3">
                  <div className="relative flex flex-col gap-4 rounded-xl bg-white p-4 shadow-2xl shadow-black sm:flex-row sm:items-center">
                    <button
                      type="button"
                      aria-label={`Remover ${item.title}`}
                      onClick={() => removeItem(item.id)}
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
                            onClick={() => updateQuantity(item.id, -1)}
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
                            onClick={() => updateQuantity(item.id, 1)}
                            className="flex h-8 w-8 items-center justify-center rounded-md border border-orange-300 text-orange-500 transition-colors hover:bg-orange-50"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>

                        <p className="text-lg font-bold text-orange-800">
                          {formatPrice(itemSubtotal)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {unavailable && (
                    <div className="flex items-start gap-2 rounded-lg border border-orange-300 bg-orange-50 px-4 py-3 text-sm text-orange-700">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <p>
                        Item indisponível para esta unidade no momento.{" "}
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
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

          {items.length > 0 && paymentMethod === "pix" && user && (
            <div ref={pixMobileRef}>
              <PixPaymentSection total={total} user={user} />
            </div>
          )}

          {items.length > 0 && paymentMethod === "card" && (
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
                    value={cardNumber}
                    onChange={(e) =>
                      setCardNumber(formatCardNumber(e.target.value))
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
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value.toUpperCase())}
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
                      value={cardExpiry}
                      onChange={(e) =>
                        setCardExpiry(formatCardExpiry(e.target.value))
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
                      value={cardCvv}
                      onChange={(e) =>
                        setCardCvv(e.target.value.replace(/\D/g, "").slice(0, 4))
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
            {couponDiscount > 0 && (
              <div className="flex justify-between text-green-700">
                <span>Desconto cupom ({appliedCouponCode})</span>
                <span className="font-medium">
                  - {formatPrice(couponDiscount)}
                </span>
              </div>
            )}
            {coinsDiscount > 0 && (
              <div className="flex justify-between text-green-700">
                <span>Desconto CoinsRaízes</span>
                <span className="font-medium">
                  - {formatPrice(coinsDiscount)}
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

          {user && (
            <div className="mt-5 flex flex-col gap-3 rounded-lg border border-orange-200 bg-orange-50 p-4">
              <div className="flex items-center gap-2">
                <CircleDollarSign className="h-5 w-5 text-green-600" />
                <span className="text-sm font-bold text-orange-800">
                  CoinsRaízes
                </span>
              </div>
              <p className="text-sm text-orange-700">
                Saldo disponível:{" "}
                <span className="font-bold">{formatPrice(currentBalance)}</span>
              </p>
              <p className="text-xs text-orange-500">
                Ganhe {formatPrice(CASHBACK_PER_ORDER)} de cashback a cada
                compra finalizada.
              </p>
              <label
                className={`flex cursor-pointer items-start gap-2 text-sm text-orange-800 ${
                  !canUseCoins ? "cursor-not-allowed opacity-50" : ""
                }`}
              >
                <input
                  type="checkbox"
                  checked={useCoins}
                  disabled={!canUseCoins}
                  onChange={(e) => setUseCoins(e.target.checked)}
                  className="mt-0.5 rounded border-orange-300 text-orange-600 focus:ring-orange-500 disabled:cursor-not-allowed"
                />
                <span>
                  Usar CoinsRaízes neste pedido
                  {useCoins && coinsDiscount > 0 && (
                    <span className="mt-1 block text-xs text-green-700">
                      Desconto de {formatPrice(coinsDiscount)} aplicado
                    </span>
                  )}
                </span>
              </label>
              <p className="text-xs text-orange-400">
                Saldo válido até {balanceValidUntil}.{" "}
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
                value={coupon}
                onChange={(e) => {
                  setCoupon(e.target.value.toUpperCase());
                  setCouponInvalid(false);
                  setCouponApplied(false);
                  setAppliedCouponCode("");
                  setCouponDiscountPercent(0);
                }}
                placeholder="CÓDIGO"
                className="flex-1 rounded-md border border-orange-300 px-3 py-2 text-sm uppercase outline-none focus:border-orange-500"
              />
              <button
                type="button"
                onClick={applyCoupon}
                className="rounded-md bg-orange-100 px-4 py-2 text-sm font-bold text-orange-500 transition-colors hover:bg-orange-200"
              >
                Aplicar
              </button>
            </div>
            {couponApplied && (
              <div className="flex items-start gap-2 rounded-lg border border-green-300 bg-green-50 px-4 py-3 text-sm text-green-700">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <p>
                  Cupom {appliedCouponCode} aplicado! Você ganhou{" "}
                  {couponDiscountPercent * 100}% de desconto.
                </p>
              </div>
            )}
            {couponInvalid && (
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
              value={unitId}
              onChange={(e) => handleUnitChange(e.target.value)}
              className="rounded-md border border-orange-300 px-3 py-2 text-sm outline-none focus:border-orange-500"
            >
              {units.map((unit) => (
                <option key={unit.id} value={unit.id}>
                  {unit.name}
                </option>
              ))}
            </select>
            <p className="text-xs text-orange-400">{currentUnit.address}</p>
          </div>

          <div className="mt-5 flex flex-col gap-2">
            <span className="text-sm font-bold text-orange-800">
              Forma de pagamento{" "}
              <span className="text-red-500" aria-hidden="true">
                *
              </span>
            </span>
            <div className="flex flex-col gap-2">
              {paymentMethods.map((method) => {
                const Icon = method.icon;
                const isSelected = paymentMethod === method.id;

                return (
                  <button
                    key={method.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setPaymentMethod(method.id)}
                    className={`flex items-center gap-3 rounded-md border px-3 py-3 text-left text-sm transition-colors ${
                      isSelected
                        ? "border-orange-500 bg-orange-50"
                        : "border-orange-300 hover:bg-orange-50"
                    }`}
                  >
                    <Icon className="h-5 w-5 shrink-0 text-orange-500" />
                    <div>
                      <p className="font-bold text-orange-800">
                        {method.label}
                      </p>
                      <p className="text-xs text-orange-400">
                        {method.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-orange-400">
              {paymentMethod === "pix" &&
                "Escaneie o QR Code abaixo para pagar com PIX."}
              {paymentMethod === "cash" &&
                "Tenha o valor exato para facilitar o atendimento."}
              {paymentMethod === "card" &&
                "Aceitamos as principais bandeiras de crédito."}
            </p>
          </div>

          {items.length > 0 && !user && (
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

          {paymentError && (
            <p
              role="alert"
              className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {paymentError}
            </p>
          )}

          <div className="mt-6">
            <Button
              text={user ? "Finalizar Pedido" : "Cadastre-se para finalizar"}
              disabled={items.length === 0}
              onClick={finalizeOrder}
              className="bg-orange-500 text-white hover:bg-orange-800 disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>
        </div>
      </div>

      {pixConfirmationOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <button
            type="button"
            className="absolute inset-0"
            onClick={() => setPixConfirmationOpen(false)}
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
                onClick={confirmPixPayment}
                className="bg-orange-500 text-white hover:bg-orange-800"
              />
              <button
                type="button"
                onClick={() => setPixConfirmationOpen(false)}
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
