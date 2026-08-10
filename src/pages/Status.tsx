import {
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  Package,
  Receipt,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Button from "../components/Button";
import { clearCart } from "../data/cart";
import {
  clearActiveOrder,
  getActiveOrder,
  saveActiveOrder,
  type OrderItem,
  type OrderStatus,
} from "../data/activeOrder";

export type { OrderItem, OrderStatus };

const formatPrice = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const orderSteps = [
  "Pedido recebido",
  "Pedido entrou na cozinha",
  "Em preparação",
  "Pronto para retirada",
  "Pedido retirado",
];

const STATUS_INTERVAL_MS = 7_000;

const linkButtonSecondaryClass =
  "block w-full cursor-pointer rounded-md border border-orange-300 bg-white px-4 py-2 text-center font-bold normal-case text-orange-800 transition-all duration-300 hover:bg-orange-50";

const pageBannerClass =
  "m-5 flex flex-col gap-2 rounded-xl border-2 border-orange-500 bg-amber-100 p-7";

const pageContentClass =
  "m-5 flex flex-col gap-6 rounded-xl border-2 border-orange-500 bg-amber-100 p-7";

const cardClass = "rounded-xl bg-white p-6 shadow-2xl shadow-black";

const sectionTitleClass = "text-xl font-bold text-orange-800";

const backLinkClass =
  "inline-flex items-center gap-2 font-bold text-orange-500 transition-colors hover:text-orange-800";

type DetailFieldProps = {
  label: string;
  value: string;
  highlight?: boolean;
  fullWidth?: boolean;
};

const DetailField = ({
  label,
  value,
  highlight = false,
  fullWidth = false,
}: DetailFieldProps) => (
  <div
    className={`rounded-lg bg-amber-50 px-4 py-3 ${fullWidth ? "md:col-span-2" : ""}`}
  >
    <p className="text-sm text-orange-600">{label}</p>
    <p
      className={`font-bold ${highlight ? "text-orange-500" : "text-orange-900"}`}
    >
      {value}
    </p>
  </div>
);

const StatusBadge = ({ label }: { label: string }) => {
  const pickedUp = label === "Pedido retirado";
  const ready = label === "Pronto para retirada";

  return (
    <span
      className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-sm font-bold ${
        pickedUp
          ? "bg-orange-100 text-orange-800"
          : ready
            ? "bg-green-100 text-green-700"
            : "bg-blue-100 text-blue-700"
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          pickedUp
            ? "bg-orange-500"
            : ready
              ? "bg-green-500"
              : "bg-blue-500"
        }`}
      />
      {label}
    </span>
  );
};

const OrderProgress = ({ currentStep }: { currentStep: number }) => (
  <div className={cardClass}>
    <div className="hidden items-start justify-between md:flex">
      {orderSteps.map((step, index) => {
        const stepNumber = index + 1;
        const isActive = stepNumber === currentStep;
        const isCompleted = stepNumber < currentStep;

        return (
          <div
            key={step}
            className="relative flex flex-1 flex-col items-center gap-2"
          >
            {index < orderSteps.length - 1 && (
              <span
                className={`absolute left-[calc(50%+1rem)] top-4 h-0.5 w-[calc(100%-2rem)] ${
                  isCompleted ? "bg-orange-400" : "bg-orange-200"
                }`}
              />
            )}
            <span
              className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                isActive
                  ? "bg-orange-500 text-white"
                  : isCompleted
                    ? "bg-orange-300 text-orange-800"
                    : "bg-orange-100 text-orange-400"
              }`}
            >
              {stepNumber}
            </span>
            <span
              className={`max-w-24 text-center text-xs font-bold leading-tight ${
                isActive ? "text-orange-600" : isCompleted ? "text-orange-500" : "text-orange-400"
              }`}
            >
              {step}
            </span>
          </div>
        );
      })}
    </div>

    <ol className="flex flex-col gap-3 md:hidden">
      {orderSteps.map((step, index) => {
        const stepNumber = index + 1;
        const isActive = stepNumber === currentStep;
        const isCompleted = stepNumber < currentStep;

        return (
          <li
            key={step}
            className={`flex items-center gap-3 rounded-lg px-3 py-2 ${
              isActive ? "bg-orange-50" : ""
            }`}
          >
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                isActive
                  ? "bg-orange-500 text-white"
                  : isCompleted
                    ? "bg-orange-300 text-orange-800"
                    : "bg-orange-100 text-orange-400"
              }`}
            >
              {stepNumber}
            </span>
            <span
              className={`text-sm font-bold ${
                isActive ? "text-orange-600" : isCompleted ? "text-orange-500" : "text-orange-400"
              }`}
            >
              {step}
            </span>
          </li>
        );
      })}
    </ol>
  </div>
);

type OrderConfirmationProps = {
  order: OrderStatus;
  onTrackOrder: () => void;
};

const OrderConfirmation = ({ order, onTrackOrder }: OrderConfirmationProps) => (
  <div>
    <div className={`${pageBannerClass} items-center text-center`}>
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-500">
        <CheckCircle2 className="h-12 w-12 text-white" strokeWidth={2.5} />
      </div>
      <h1 className="text-3xl font-bold text-orange-800">Pedido confirmado!</h1>
      <p className="text-sm text-orange-500">
        Seu pagamento foi aprovado e o pedido está sendo preparado.
      </p>
    </div>

    <div className={pageContentClass}>
      <section className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <Receipt className="h-6 w-6 text-orange-500" />
          <h2 className={sectionTitleClass}>Resumo do pedido</h2>
        </div>

        <div className={cardClass}>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <DetailField
              label="Número do pedido"
              value={order.orderNumber}
              highlight
            />
            <DetailField label="Forma de pagamento" value={order.paymentMethod} />
            <DetailField
              label="Total pago"
              value={formatPrice(order.totalPaid)}
              highlight
            />
            <DetailField label="Retirada em" value={order.pickupUnit} />
            <DetailField
              label="Previsão de preparo"
              value={order.prepTimeEstimate}
              highlight
            />
            <DetailField label="Transação" value={order.transaction} fullWidth />
          </div>

          <div className="mt-4 flex flex-col gap-2 border-t border-orange-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-sm font-bold text-orange-800">Status</span>
            <StatusBadge label="Pedido recebido" />
          </div>
        </div>
      </section>

      <div className="flex flex-col gap-3">
        <Button
          text="Acompanhar pedido"
          onClick={onTrackOrder}
          className="normal-case bg-orange-500 text-white hover:bg-orange-800"
        />

        <Link to="/" className={linkButtonSecondaryClass}>
          Voltar ao início
        </Link>
      </div>
    </div>
  </div>
);

type OrderTrackingProps = {
  order: OrderStatus;
  onBack: () => void;
};

const OrderTracking = ({ order, onBack }: OrderTrackingProps) => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const currentStatus = orderSteps[currentStep - 1];
  const orderPickedUp = currentStep === orderSteps.length;

  useEffect(() => {
    if (currentStep >= orderSteps.length) return;

    const timer = setInterval(() => {
      setCurrentStep((prev) => Math.min(prev + 1, orderSteps.length));
    }, STATUS_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [currentStep]);

  useEffect(() => {
    if (!orderPickedUp) return;

    const timer = setTimeout(() => {
      clearActiveOrder();
      clearCart();
      navigate("/");
    }, 1500);

    return () => clearTimeout(timer);
  }, [orderPickedUp, navigate]);

  return (
  <div>
    <div className={pageBannerClass}>
      <button type="button" onClick={onBack} className={backLinkClass}>
        <ArrowLeft className="h-4 w-4" />
        Meus Pedidos
      </button>

      <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-orange-800">
            Pedido #{order.orderNumber}
          </h1>
          <p className="mt-1 text-sm text-orange-500">{order.orderDate}</p>
        </div>
        <StatusBadge label={currentStatus} />
      </div>
    </div>

    <div className={pageContentClass}>
      <section className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <ClipboardList className="h-6 w-6 text-orange-500" />
          <h2 className={sectionTitleClass}>Acompanhamento</h2>
        </div>
        <OrderProgress currentStep={currentStep} />
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <Package className="h-6 w-6 text-orange-500" />
          <h2 className={sectionTitleClass}>Itens do Pedido</h2>
        </div>

        <div className={`${cardClass} flex flex-col gap-4`}>
          {order.items.map((item) => (
            <div
              key={`${item.title}-${item.unitPrice}`}
              className="flex items-center justify-between gap-4 rounded-lg bg-amber-50 p-4"
            >
              <div className="flex items-center gap-3">
                {item.image ? (
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-orange-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-orange-100 text-lg font-bold text-orange-500">
                    {item.title.charAt(0)}
                  </div>
                )}
                <div>
                  <p className="font-bold text-orange-900">{item.title}</p>
                  <p className="text-sm text-orange-500">
                    {formatPrice(item.unitPrice)} x {item.quantity}
                  </p>
                </div>
              </div>
              <p className="font-bold text-orange-500">
                {formatPrice(item.unitPrice * item.quantity)}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <Receipt className="h-6 w-6 text-orange-500" />
          <h2 className={sectionTitleClass}>Resumo financeiro</h2>
        </div>

        <div className={cardClass}>
          <div className="flex flex-col gap-2 text-sm">
            <div className="flex justify-between">
              <span className="text-orange-600">Subtotal</span>
              <span className="font-medium text-orange-800">
                {formatPrice(order.subtotal)}
              </span>
            </div>
            {order.subtotal > order.totalPaid && (
              <div className="flex justify-between text-green-700">
                <span>Descontos</span>
                <span className="font-medium">
                  - {formatPrice(order.subtotal - order.totalPaid)}
                </span>
              </div>
            )}
            <div className="flex justify-between border-t border-orange-100 pt-2">
              <span className="text-lg font-bold text-orange-800">
                Total pago
              </span>
              <span className="text-xl font-bold text-orange-500">
                {formatPrice(order.totalPaid)}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <ClipboardList className="h-6 w-6 text-orange-500" />
          <h2 className={sectionTitleClass}>Detalhes do pedido</h2>
        </div>

        <div className={cardClass}>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <DetailField label="Transação" value={order.transaction} fullWidth />
            <DetailField
              label="Forma de pagamento"
              value={order.paymentMethod}
            />
            <DetailField label="Retirada em" value={order.pickupUnit} />
            <DetailField
              label="Previsão de preparo"
              value={order.prepTimeEstimate}
              highlight
            />
          </div>
        </div>
      </section>

      <Link to="/" className={linkButtonSecondaryClass}>
        Voltar ao início
      </Link>
    </div>
  </div>
  );
};

const NoActiveOrder = () => (
  <div>
    <div className={`${pageBannerClass} items-center text-center`}>
      <h1 className="text-3xl font-bold text-orange-800">Meus Pedidos</h1>
      <p className="text-sm text-orange-500">
        Você não possui nenhum pedido ativo no momento.
      </p>
    </div>

    <div className={`${pageContentClass} items-center text-center`}>
      <p className="text-orange-700">
        Faça um pedido pelo cardápio e acompanhe o status aqui.
      </p>
      <div className="flex w-full max-w-md flex-col gap-3">
        <Link
          to="/#menu"
          className="block w-full rounded-md bg-orange-500 px-4 py-2 text-center font-bold normal-case text-white transition-all duration-300 hover:bg-orange-800"
        >
          Ver cardápio
        </Link>
        <Link to="/" className={linkButtonSecondaryClass}>
          Voltar ao início
        </Link>
      </div>
    </div>
  </div>
);

const Status = () => {
  const location = useLocation();
  const locationState = location.state as
    | (OrderStatus & { isTracking?: boolean })
    | { isTracking?: boolean }
    | null;

  const savedOrder = getActiveOrder();
  const orderFromState =
    locationState && "orderNumber" in locationState ? locationState : null;
  const order = orderFromState ?? savedOrder;

  const [isTracking, setIsTracking] = useState(
    locationState?.isTracking === true,
  );

  useEffect(() => {
    if (orderFromState) {
      saveActiveOrder(orderFromState);
    }
  }, [orderFromState]);

  if (!order) {
    return <NoActiveOrder />;
  }

  return isTracking ? (
    <OrderTracking
      order={order}
      onBack={() => setIsTracking(false)}
    />
  ) : (
    <OrderConfirmation
      order={order}
      onTrackOrder={() => setIsTracking(true)}
    />
  );
};

export default Status;
