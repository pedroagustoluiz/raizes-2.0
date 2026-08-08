import Button from "./Button";

type CardProps = {
  image: string;
  title: string;
  description: string;
  price: string;
};

const Card = ({ image, title, description, price }: CardProps) => {
  return (
    <div className="shadow-2xl shadow-black rounded-xl overflow-hidden">
      <div className="aspect-[4/3] w-full overflow-hidden">
        <img
          src={image}
          alt="imagem do produto"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="bg-white p-5 flex flex-col gap-3 ">
        <h1 className="text-lg font-bold">{title}</h1>
        <p className="text-sm text-orange-500">{description}</p>
        <p className="text-lg font-bold text-orange-500">{price}</p>
        <Button
          text="Adicionar ao carrinho"
          className="bg-orange-500 text-white hover:bg-orange-800"
        />
      </div>
    </div>
  );
};

export default Card;
