import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import Button from "../components/Button";
import { loginUser } from "../data/user";

const inputClass =
  "w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-orange-500 focus:ring-1 focus:ring-orange-500";

const labelClass = "mb-1.5 block text-sm font-semibold text-orange-800";

const Login = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get("redirect") ?? "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setError("");

    const result = loginUser(email, password);

    if (!result.ok) {
      setError(result.error);
      return;
    }

    navigate(redirect);
  };

  return (
    <div className="m-5 overflow-hidden rounded-xl border-2 border-orange-500 bg-white shadow-2xl shadow-black">
      <div className="grid min-h-160 grid-cols-1 lg:grid-cols-2">
        <div className="relative flex h-48 items-center justify-center bg-amber-50 lg:hidden">
          <img
            src="/mainLogo.png"
            alt="Raízes do Nordeste"
            className="h-36 w-36 object-contain"
          />
        </div>

        <div className="flex flex-col justify-center px-8 py-10 sm:px-12 lg:px-16">
          <h1 className="mb-8 text-3xl font-bold text-orange-800">
            Entrar agora
          </h1>

          {redirect === "/cart" && (
            <p className="mb-5 rounded-lg bg-orange-50 px-4 py-3 text-sm text-orange-700">
              Faça login para finalizar o pedido.
            </p>
          )}

          <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className={labelClass}>
                E-mail
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="Digite seu e-mail"
                className={inputClass}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label htmlFor="password" className={labelClass}>
                Senha
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                placeholder="Digite sua senha"
                className={inputClass}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {error}
              </p>
            )}

            <Button
              text="Entrar"
              type="submit"
              className="normal-case bg-orange-800 text-white hover:bg-orange-500"
            />
          </form>

          <p className="mt-8 text-center text-sm text-gray-700">
            Não tem uma conta?{" "}
            <Link
              to={`/register${redirect !== "/" ? `?redirect=${encodeURIComponent(redirect)}` : ""}`}
              className="font-medium text-orange-600 hover:underline"
            >
              Cadastre-se
            </Link>
          </p>
        </div>

        <div className="hidden items-center justify-center bg-amber-50 p-8 lg:flex">
          <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-l-[3rem] bg-amber-50">
            <img
              src="/mainLogo.png"
              alt="Raízes do Nordeste"
              className="max-h-full max-w-full object-contain p-6"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
