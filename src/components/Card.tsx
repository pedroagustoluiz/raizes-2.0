import Button from "./Button";

type CardProps = {
  image: string;
  title: string;
  description: string;
  price: string;
  onAddToCart?: () => void;
};

const Card = ({ image, title, description, price, onAddToCart }: CardProps) => {
  return (
    <div className="mx-auto w-full max-w-none overflow-hidden rounded-xl shadow-2xl shadow-black md:max-w-[280px] lg:max-w-[300px]">
      <div className="aspect-[4/3] w-full overflow-hidden md:aspect-[16/10]">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="flex flex-col gap-3 bg-white p-5 md:gap-2 md:p-4">
        <h3 className="text-lg font-bold md:text-base">{title}</h3>
        <p className="text-sm text-orange-500 md:line-clamp-2">{description}</p>
        <p className="text-lg font-bold text-orange-500 md:text-base">{price}</p>
        <Button
          text="Adicionar ao carrinho"
          className="bg-orange-500 text-white hover:bg-orange-800 md:py-1.5 md:text-sm"
          onClick={onAddToCart}
        />
      </div>
    </div>
  );
};

export default Card;
