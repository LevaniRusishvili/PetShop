import { useDispatch } from "react-redux";
import { addToCart, setActivePage } from "../../store/slices/ClientSlice";
import type { Animal } from "../../types";

interface PetCardProps {
  animal: Animal | null;
}

const PetCard = ({ animal }: PetCardProps) => {
  const dispatch = useDispatch();

  if (!animal) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="w-12 h-12 border-3 border-amber-200 border-t-amber-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <button
        onClick={() => dispatch(setActivePage("Home"))}
        className="text-amber-500 mb-4 block hover:text-amber-600 transition-colors"
      >
        ← Back to Home
      </button>

      <div className="bg-white rounded-2xl border border-amber-100 p-6 shadow-sm">
        <img
          src={animal.image}
          alt={animal.name}
          className="w-full h-80 object-cover rounded-xl mb-6"
        />
        <h1 className="text-3xl font-playfair font-bold text-stone-700 mb-2">
          {animal.name}
        </h1>
        <p className="text-2xl font-bold text-amber-600 mb-4">
          ${animal.priceUSD}
        </p>
        <p className="text-stone-500 leading-relaxed">{animal.description}</p>
        <button className="mt-6 w-full py-3 bg-amber-500 text-white rounded-lg font-medium hover:bg-amber-600 transition-colors"
        onClick={()=>dispatch(addToCart(animal.id))}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default PetCard;
