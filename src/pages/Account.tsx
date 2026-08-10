import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import {
  atualizarUsuario,
  excluirUsuario,
  obterUsuarioLogado,
  sair,
  type Usuario,
} from "../data/usuario";

const inputClass =
  "w-full rounded-lg border border-orange-200 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none transition-colors focus:border-orange-500 focus:ring-1 focus:ring-orange-500";

const labelClass = "mb-1.5 block text-sm font-semibold text-orange-800";

const Account = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<Usuario | null>(() => obterUsuarioLogado());
  const [editando, setEditando] = useState(false);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [dataNascimento, setDataNascimento] = useState("");
  const [novaSenha, setNovaSenha] = useState("");
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  useEffect(() => {
    if (!user) {
      navigate("/login?redirect=/account", { replace: true });
    }
  }, [user, navigate]);

  const iniciarEdicao = () => {
    if (!user) return;
    setNome(user.nome);
    setEmail(user.email);
    setDataNascimento(user.dataNascimento);
    setNovaSenha("");
    setErro("");
    setSucesso("");
    setEditando(true);
  };

  const cancelarEdicao = () => {
    setEditando(false);
    setErro("");
    setSucesso("");
  };

  const handleSalvar = (event: React.FormEvent) => {
    event.preventDefault();
    if (!user) return;

    setErro("");
    setSucesso("");

    const resultado = atualizarUsuario({
      emailAtual: user.email,
      nome,
      email,
      dataNascimento,
      ...(novaSenha ? { senha: novaSenha } : {}),
    });

    if (!resultado.ok) {
      setErro(resultado.erro);
      return;
    }

    setUser(resultado.usuario);
    setEditando(false);
    setSucesso("Perfil atualizado com sucesso!");
  };

  const handleSair = () => {
    sair();
    navigate("/login");
  };

  const handleExclusaoDados = () => {
    if (!user) return;

    const confirmou = window.confirm(
      "Tem certeza que deseja solicitar a exclusão dos seus dados? Esta ação não pode ser desfeita.",
    );

    if (!confirmou) return;

    excluirUsuario(user.email);
    navigate("/", { replace: true });
  };

  if (!user) return null;

  const initial = user.nome.charAt(0).toUpperCase();

  const dataFields = [
    { label: "Nome completo", value: user.nome },
    { label: "E-mail", value: user.email },
    {
      label: "Data de nascimento",
      value: new Date(user.dataNascimento + "T00:00:00").toLocaleDateString(
        "pt-BR",
        { day: "2-digit", month: "long", year: "numeric" },
      ),
    },
    {
      label: "Consentimento LGPD",
      value: `Consentimento registrado em ${user.lgpdConsentDate}`,
      fullWidth: true,
    },
  ];

  return (
    <div>
      <div className="m-5 flex flex-col items-center gap-2 rounded-xl border-2 border-orange-500 bg-amber-100 p-7">
        <h1 className="text-3xl font-bold text-orange-800">Minha Conta</h1>
      </div>

      <div className="m-5 flex flex-col gap-6 rounded-xl border-2 border-orange-500 bg-amber-100 p-7">
        <div className="flex items-center gap-4 rounded-xl bg-linear-to-l from-orange-500 to-orange-800 p-6 text-white shadow-2xl shadow-black">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-white text-3xl font-bold text-gray-500">
            {initial}
          </div>
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-bold">{user.nome}</h2>
            <p className="text-orange-100">{user.email}</p>
            <p className="text-sm text-orange-200">
              Membro desde {user.memberSince}
            </p>
          </div>
        </div>

        {sucesso && !editando && (
          <p className="rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">
            {sucesso}
          </p>
        )}

        <section className="flex flex-col gap-4 rounded-xl bg-white p-6 shadow-2xl shadow-black">
          <h2 className="text-xl font-bold text-orange-800">
            {editando ? "Editar Perfil" : "Meus Dados"}
          </h2>

          {editando ? (
            <form className="flex flex-col gap-4" onSubmit={handleSalvar}>
              <div>
                <label htmlFor="edit-nome" className={labelClass}>
                  Nome completo
                </label>
                <input
                  id="edit-nome"
                  type="text"
                  autoComplete="name"
                  className={inputClass}
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  required
                />
              </div>

              <div>
                <label htmlFor="edit-email" className={labelClass}>
                  E-mail
                </label>
                <input
                  id="edit-email"
                  type="email"
                  autoComplete="email"
                  className={inputClass}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div>
                <label htmlFor="edit-nascimento" className={labelClass}>
                  Data de nascimento
                </label>
                <input
                  id="edit-nascimento"
                  type="date"
                  autoComplete="bday"
                  className={inputClass}
                  value={dataNascimento}
                  onChange={(e) => setDataNascimento(e.target.value)}
                  required
                />
              </div>

              <div>
                <label htmlFor="edit-senha" className={labelClass}>
                  Nova senha{" "}
                  <span className="font-normal text-orange-500">
                    (opcional)
                  </span>
                </label>
                <input
                  id="edit-senha"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Deixe em branco para manter a atual"
                  className={inputClass}
                  value={novaSenha}
                  onChange={(e) => setNovaSenha(e.target.value)}
                  minLength={4}
                />
              </div>

              {erro && (
                <p
                  role="alert"
                  className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  {erro}
                </p>
              )}

              <div className="flex flex-col gap-2 sm:flex-row">
                <Button
                  text="Salvar alterações"
                  type="submit"
                  className="normal-case bg-orange-800 text-white hover:bg-orange-500"
                />
                <Button
                  text="Cancelar"
                  type="button"
                  onClick={cancelarEdicao}
                  className="normal-case border border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                />
              </div>
            </form>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {dataFields.map(({ label, value, fullWidth }) => (
                <div
                  key={label}
                  className={`rounded-lg bg-amber-50 px-4 py-3 ${fullWidth ? "md:col-span-2" : ""}`}
                >
                  <p className="text-sm text-orange-600">{label}</p>
                  <p className="font-bold text-orange-900">{value}</p>
                </div>
              ))}
            </div>
          )}
        </section>

        {!editando && (
          <div className="flex flex-col gap-3">
            <Button
              text="Editar Perfil"
              onClick={iniciarEdicao}
              className="normal-case bg-orange-800 text-white hover:bg-orange-500"
            />

            <Button
              text="Sair da Conta"
              onClick={handleSair}
              className="normal-case border border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
            />

            <button
              type="button"
              onClick={handleExclusaoDados}
              className="w-full cursor-pointer rounded-md border border-red-400 bg-white px-4 py-2 font-bold text-red-600 transition-all duration-300 hover:bg-red-50"
            >
              Solicitar Exclusão de Dados (LGPD)
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Account;
