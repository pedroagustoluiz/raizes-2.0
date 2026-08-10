import { Link } from "react-router-dom";
import Button from "../components/Button";

const user = {
  name: "pedro",
  email: "pedro@gmail.com",
  memberSince: "06 de agosto de 2026",
  lgpdConsentDate: "06 de agosto de 2026",
};

const dataFields = [
  { label: "Nome completo", value: user.name },
  { label: "E-mail", value: user.email },
  {
    label: "Consentimento LGPD",
    value: `Consentimento registrado em ${user.lgpdConsentDate}`,
    fullWidth: true,
  },
];

const Account = () => {
  const initial = user.name.charAt(0).toUpperCase();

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
            <h2 className="text-2xl font-bold">{user.name}</h2>
            <p className="text-orange-100">{user.email}</p>
            <p className="text-sm text-orange-200">
              Membro desde {user.memberSince}
            </p>
          </div>
        </div>

        <section className="flex flex-col gap-4 rounded-xl bg-white p-6 shadow-2xl shadow-black">
          <h2 className="text-xl font-bold text-orange-800">Meus Dados</h2>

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
        </section>

        <div className="flex flex-col gap-3">
          <Button
            text="Editar Perfil"
            className="normal-case bg-orange-800 text-white hover:bg-orange-500"
          />

          <Link to="/login">
            <Button
              text="Sair da Conta"
              className="normal-case border border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
            />
          </Link>

          <button
            type="button"
            className="w-full cursor-pointer rounded-md border border-red-400 bg-white px-4 py-2 font-bold text-red-600 transition-all duration-300 hover:bg-red-50"
          >
            Solicitar Exclusão de Dados (LGPD)
          </button>
        </div>
      </div>
    </div>
  );
};

export default Account;
