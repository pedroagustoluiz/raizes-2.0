import { Link } from "react-router-dom";
import Button from "../components/Button";

const inputClass =
  "w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-orange-500 focus:ring-1 focus:ring-orange-500";

const labelClass = "mb-1.5 block text-sm font-semibold text-orange-800";

const Register = () => {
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
            Criar conta
          </h1>

          <form
            className="flex flex-col gap-5"
            onSubmit={(event) => event.preventDefault()}
          >
            <div>
              <label htmlFor="name" className={labelClass}>
                Nome
              </label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                placeholder="Digite seu nome"
                className={inputClass}
              />
            </div>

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
              />
            </div>

            <div>
              <label htmlFor="password" className={labelClass}>
                Senha
              </label>
              <input
                id="password"
                type="password"
                autoComplete="new-password"
                placeholder="Digite sua senha"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="birthdate" className={labelClass}>
                Data de nascimento
              </label>
              <input
                id="birthdate"
                type="date"
                autoComplete="bday"
                className={inputClass}
              />
            </div>

            <label className="flex cursor-pointer items-start gap-2 text-sm text-gray-700">
              <input
                type="checkbox"
                required
                className="mt-0.5 rounded border-gray-300 text-orange-600 focus:ring-orange-500"
              />
              <span>
                Autorizo o tratamento dos meus dados pessoais conforme a{" "}
                <Link
                  to="#"
                  className="text-orange-600 underline hover:text-orange-800"
                >
                  Lei Geral de Proteção de Dados (LGPD)
                </Link>
                .
              </span>
            </label>

            <Button
              text="Cadastrar"
              type="submit"
              className="normal-case bg-orange-800 text-white hover:bg-orange-500"
            />
          </form>

          <p className="mt-8 text-center text-sm text-gray-700">
            Já tem uma conta?{" "}
            <Link
              to="/login"
              className="font-medium text-blue-600 hover:underline"
            >
              Entrar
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

export default Register;
