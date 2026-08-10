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
import { limparCarrinho } from "../data/carrinho";
import {
  limparPedidoAtivo,
  obterPedidoAtivo,
  salvarPedidoAtivo,
  type PedidoItem,
  type PedidoStatus,
} from "../data/pedidoAtivo";

export type { PedidoItem, PedidoStatus };

const formatPrice = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const etapasPedido = [
  "Pedido recebido",
  "Pedido entrou na cozinha",
  "Em preparação",
  "Pronto para retirada",
  "Pedido retirado",
];

const INTERVALO_STATUS_MS = 7_000;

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
  const retirado = label === "Pedido retirado";
  const pronto = label === "Pronto para retirada";

  return (
    <span
      className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-sm font-bold ${
        retirado
          ? "bg-orange-100 text-orange-800"
          : pronto
            ? "bg-green-100 text-green-700"
            : "bg-blue-100 text-blue-700"
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          retirado
            ? "bg-orange-500"
            : pronto
              ? "bg-green-500"
              : "bg-blue-500"
        }`}
      />
      {label}
    </span>
  );
};

const ProgressoPedido = ({ etapaAtual }: { etapaAtual: number }) => (
  <div className={cardClass}>
    <div className="hidden items-start justify-between md:flex">
      {etapasPedido.map((etapa, index) => {
        const numero = index + 1;
        const ativa = numero === etapaAtual;
        const concluida = numero < etapaAtual;

        return (
          <div
            key={etapa}
            className="relative flex flex-1 flex-col items-center gap-2"
          >
            {index < etapasPedido.length - 1 && (
              <span
                className={`absolute left-[calc(50%+1rem)] top-4 h-0.5 w-[calc(100%-2rem)] ${
                  concluida ? "bg-orange-400" : "bg-orange-200"
                }`}
              />
            )}
            <span
              className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                ativa
                  ? "bg-orange-500 text-white"
                  : concluida
                    ? "bg-orange-300 text-orange-800"
                    : "bg-orange-100 text-orange-400"
              }`}
            >
              {numero}
            </span>
            <span
              className={`max-w-24 text-center text-xs font-bold leading-tight ${
                ativa ? "text-orange-600" : concluida ? "text-orange-500" : "text-orange-400"
              }`}
            >
              {etapa}
            </span>
          </div>
        );
      })}
    </div>

    <ol className="flex flex-col gap-3 md:hidden">
      {etapasPedido.map((etapa, index) => {
        const numero = index + 1;
        const ativa = numero === etapaAtual;
        const concluida = numero < etapaAtual;

        return (
          <li
            key={etapa}
            className={`flex items-center gap-3 rounded-lg px-3 py-2 ${
              ativa ? "bg-orange-50" : ""
            }`}
          >
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                ativa
                  ? "bg-orange-500 text-white"
                  : concluida
                    ? "bg-orange-300 text-orange-800"
                    : "bg-orange-100 text-orange-400"
              }`}
            >
              {numero}
            </span>
            <span
              className={`text-sm font-bold ${
                ativa ? "text-orange-600" : concluida ? "text-orange-500" : "text-orange-400"
              }`}
            >
              {etapa}
            </span>
          </li>
        );
      })}
    </ol>
  </div>
);

type ConfirmacaoPedidoProps = {
  pedido: PedidoStatus;
  onAcompanhar: () => void;
};

const ConfirmacaoPedido = ({ pedido, onAcompanhar }: ConfirmacaoPedidoProps) => (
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
              value={pedido.numeroPedido}
              highlight
            />
            <DetailField label="Forma de pagamento" value={pedido.formaPagamento} />
            <DetailField
              label="Total pago"
              value={formatPrice(pedido.totalPago)}
              highlight
            />
            <DetailField label="Retirada em" value={pedido.unidadeRetirada} />
            <DetailField
              label="Previsão de preparo"
              value={pedido.previsaoPreparo}
              highlight
            />
            <DetailField label="Transação" value={pedido.transacao} fullWidth />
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
          onClick={onAcompanhar}
          className="normal-case bg-orange-500 text-white hover:bg-orange-800"
        />

        <Link to="/" className={linkButtonSecondaryClass}>
          Voltar ao início
        </Link>
      </div>
    </div>
  </div>
);

type AcompanhamentoPedidoProps = {
  pedido: PedidoStatus;
  onVoltar: () => void;
};

const AcompanhamentoPedido = ({
  pedido,
  onVoltar,
}: AcompanhamentoPedidoProps) => {
  const navigate = useNavigate();
  const [etapaAtual, setEtapaAtual] = useState(1);
  const statusAtual = etapasPedido[etapaAtual - 1];
  const pedidoRetirado = etapaAtual === etapasPedido.length;

  useEffect(() => {
    if (etapaAtual >= etapasPedido.length) return;

    const timer = setInterval(() => {
      setEtapaAtual((prev) => Math.min(prev + 1, etapasPedido.length));
    }, INTERVALO_STATUS_MS);

    return () => clearInterval(timer);
  }, [etapaAtual]);

  useEffect(() => {
    if (!pedidoRetirado) return;

    const timer = setTimeout(() => {
      limparPedidoAtivo();
      limparCarrinho();
      navigate("/");
    }, 1500);

    return () => clearTimeout(timer);
  }, [pedidoRetirado, navigate]);

  return (
  <div>
    <div className={pageBannerClass}>
      <button type="button" onClick={onVoltar} className={backLinkClass}>
        <ArrowLeft className="h-4 w-4" />
        Meus Pedidos
      </button>

      <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-orange-800">
            Pedido #{pedido.numeroPedido}
          </h1>
          <p className="mt-1 text-sm text-orange-500">{pedido.dataPedido}</p>
        </div>
        <StatusBadge label={statusAtual} />
      </div>
    </div>

    <div className={pageContentClass}>
      <section className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <ClipboardList className="h-6 w-6 text-orange-500" />
          <h2 className={sectionTitleClass}>Acompanhamento</h2>
        </div>
        <ProgressoPedido etapaAtual={etapaAtual} />
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <Package className="h-6 w-6 text-orange-500" />
          <h2 className={sectionTitleClass}>Itens do Pedido</h2>
        </div>

        <div className={`${cardClass} flex flex-col gap-4`}>
          {pedido.itens.map((item) => (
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
                {formatPrice(pedido.subtotal)}
              </span>
            </div>
            {pedido.subtotal > pedido.totalPago && (
              <div className="flex justify-between text-green-700">
                <span>Descontos</span>
                <span className="font-medium">
                  - {formatPrice(pedido.subtotal - pedido.totalPago)}
                </span>
              </div>
            )}
            <div className="flex justify-between border-t border-orange-100 pt-2">
              <span className="text-lg font-bold text-orange-800">
                Total pago
              </span>
              <span className="text-xl font-bold text-orange-500">
                {formatPrice(pedido.totalPago)}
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
            <DetailField label="Transação" value={pedido.transacao} fullWidth />
            <DetailField
              label="Forma de pagamento"
              value={pedido.formaPagamento}
            />
            <DetailField label="Retirada em" value={pedido.unidadeRetirada} />
            <DetailField
              label="Previsão de preparo"
              value={pedido.previsaoPreparo}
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

const SemPedidoAtivo = () => (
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
    | (PedidoStatus & { acompanhar?: boolean })
    | { acompanhar?: boolean }
    | null;

  const pedidoSalvo = obterPedidoAtivo();
  const pedidoFromState =
    locationState && "numeroPedido" in locationState ? locationState : null;
  const pedido = pedidoFromState ?? pedidoSalvo;

  const [acompanhando, setAcompanhando] = useState(
    locationState?.acompanhar === true,
  );

  useEffect(() => {
    if (pedidoFromState) {
      salvarPedidoAtivo(pedidoFromState);
    }
  }, [pedidoFromState]);

  if (!pedido) {
    return <SemPedidoAtivo />;
  }

  return acompanhando ? (
    <AcompanhamentoPedido
      pedido={pedido}
      onVoltar={() => setAcompanhando(false)}
    />
  ) : (
    <ConfirmacaoPedido
      pedido={pedido}
      onAcompanhar={() => setAcompanhando(true)}
    />
  );
};

export default Status;
