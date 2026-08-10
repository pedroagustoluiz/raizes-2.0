import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import Button from "../components/Button";
import { cadastrarUsuario } from "../data/usuario";

const inputClass =
  "w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-orange-500 focus:ring-1 focus:ring-orange-500";

const labelClass = "mb-1.5 block text-sm font-semibold text-orange-800";

const Register = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get("redirect") ?? "/";

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [dataNascimento, setDataNascimento] = useState("");
  const [erro, setErro] = useState("");
  const [politicaAberta, setPoliticaAberta] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setErro("");

    const resultado = cadastrarUsuario({
      nome: nome.trim(),
      email: email.trim(),
      senha,
      dataNascimento,
    });

    if (!resultado.ok) {
      setErro(resultado.erro);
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
            Criar conta
          </h1>

          {redirect === "/cart" && (
            <p className="mb-5 rounded-lg bg-orange-50 px-4 py-3 text-sm text-orange-700">
              Crie sua conta para finalizar o pedido.
            </p>
          )}

          <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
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
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                required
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
                autoComplete="new-password"
                placeholder="Digite sua senha"
                className={inputClass}
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                required
                minLength={4}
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
                value={dataNascimento}
                onChange={(e) => setDataNascimento(e.target.value)}
                required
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
                <button
                  type="button"
                  onClick={() => setPoliticaAberta(true)}
                  className="text-orange-600 underline hover:text-orange-800"
                >
                  Lei Geral de Proteção de Dados (LGPD)
                </button>
                .
              </span>
            </label>

            {erro && (
              <p
                role="alert"
                className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {erro}
              </p>
            )}

            <Button
              text="Cadastrar"
              type="submit"
              className="normal-case bg-orange-800 text-white hover:bg-orange-500"
            />
          </form>

          <p className="mt-8 text-center text-sm text-gray-700">
            Já tem uma conta?{" "}
            <Link
              to={`/login${redirect !== "/" ? `?redirect=${encodeURIComponent(redirect)}` : ""}`}
              className="font-medium text-orange-600 hover:underline"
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

      {politicaAberta && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <button
            type="button"
            className="absolute inset-0"
            onClick={() => setPoliticaAberta(false)}
            aria-label="Fechar política de privacidade"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="politica-privacidade-titulo"
            className="relative z-10 max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-xl border-2 border-orange-500 bg-amber-100 p-6 shadow-2xl shadow-black"
          >
            <h2
              id="politica-privacidade-titulo"
              className="text-xl font-bold text-orange-800"
            >
              Política de Privacidade (LGPD)
            </h2>
            <div className="mt-4 flex flex-col gap-3 text-sm text-orange-800">
              <p>
                O Raízes do Nordeste trata seus dados pessoais (nome, e-mail e
                data de nascimento) exclusivamente para identificação da conta,
                processamento de pedidos e programa de fidelidade.
              </p>
              <p>
                Seus dados são armazenados localmente neste dispositivo para
                fins de simulação do sistema. Você pode solicitar a exclusão a
                qualquer momento na área Minha Conta.
              </p>
              <p>
                Não compartilhamos suas informações com terceiros nesta versão
                demonstrativa do aplicativo.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPoliticaAberta(false)}
              className="mt-6 w-full rounded-md bg-orange-500 px-4 py-2 font-bold text-white transition-colors hover:bg-orange-800"
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Register;
