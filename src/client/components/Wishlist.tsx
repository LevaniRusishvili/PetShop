import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../store/slices";
import { addToCart, removeFromWishlist } from "../../store/slices/ClientSlice";
import { loadCategories } from "../../utils/localStorage";
import type { Category } from "../../types";

const Wishlist = () => {
  const dispatch = useDispatch();
  const [categories, setCategories] = useState<Category[]>([]);

  const wishlistIds = useSelector((state: RootState) => state.client.wishlist);
  const animals = useSelector((state: RootState) => state.animals.animals);
  const wishlistAnimals = animals.filter((animal) =>
    wishlistIds.includes(animal.id),
  );

  useEffect(() => {
    const storedCategories = loadCategories();
    setCategories(storedCategories);
  }, []);

  const findCategory = (catId: number) => {
    const category = categories.find((cat) => cat.id === catId);
    return category ? category.title : "pet";
  };

  const handleClearAll = () => {
    wishlistAnimals.forEach((animal) => {
      dispatch(removeFromWishlist(animal.id));
    });
  };

  // Handle Move to Cart - adds to cart AND removes from wishlist (NO toggle)
  const handleMoveToCart = (animalId: number) => {
    dispatch(addToCart(animalId)); // ✅ Always adds to cart
    dispatch(removeFromWishlist(animalId)); // ✅ Always removes from wishlist
  };

  if (wishlistAnimals.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-3xl font-playfair font-bold text-stone-700 mb-2">
            Your Wishlist
          </h1>
          <div className="w-16 h-0.5 bg-amber-400 mx-auto mt-2 mb-8 rounded-full" />
        </div>
        <div className="bg-white rounded-2xl border border-amber-100 p-16 text-center shadow-sm">
          <div className="text-6xl mb-4 opacity-50">🤍</div>
          <p className="text-stone-400">Your wishlist is empty</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-playfair font-bold text-stone-700 mb-2">
          Your Wishlist
        </h1>
        <div className="w-16 h-0.5 bg-amber-400 mx-auto mt-2 rounded-full" />
      </div>

      <div className="space-y-4">
        {wishlistAnimals.map((animal) => (
          <div
            key={animal.id}
            className="bg-white rounded-xl border border-stone-100 p-5 shadow-sm hover:shadow-md transition-all duration-300"
          >
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-5 flex-1 min-w-[200px]">
                <div className="w-20 h-20 rounded-lg overflow-hidden bg-amber-50 flex-shrink-0">
                  <img
                    src={animal.image}
                    alt={animal.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-playfair font-bold text-stone-700">
                    {animal.name}
                  </h3>
                  <p className="text-sm text-stone-400">
                    {findCategory(animal.categoryId)}
                  </p>
                </div>
              </div>

              <div className="min-w-[100px]">
                <p className="text-xl font-bold text-amber-600">
                  ${animal.priceUSD}
                </p>
              </div>

              <div className="flex gap-3">
                {animal.stock > 0 ? (
                  <button
                    onClick={() => handleMoveToCart(animal.id)}
                    className="px-5 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg transition-colors text-sm font-medium"
                  >
                    Move to Cart
                  </button>
                ) : (
                  <span className="px-5 py-2 bg-red-100 text-red-500 rounded-lg text-sm font-medium">
                    Out of Stock
                  </span>
                )}

                <button
                  onClick={() => dispatch(removeFromWishlist(animal.id))}
                  className="px-5 py-2 border border-stone-200 text-stone-500 hover:bg-rose-50 hover:text-rose-500 hover:border-rose-200 rounded-lg transition-colors text-sm font-medium"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {wishlistAnimals.length > 0 && (
        <div className="mt-8 text-right">
          <button
            onClick={handleClearAll}
            className="px-6 py-2 border border-stone-200 text-stone-500 hover:bg-rose-50 hover:text-rose-500 hover:border-rose-200 rounded-lg transition-colors text-sm font-medium"
          >
            Clear All
          </button>
        </div>
      )}
    </div>
  );
};

export default Wishlist;
