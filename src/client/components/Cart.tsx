import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../store/slices";
import { clearCart, removeFromCart } from "../../store/slices/ClientSlice";
import { useState } from "react";

const Cart = () => {
  const dispatch = useDispatch();
  const cartIds = useSelector((state: RootState) => state.client.cart);
  const animals = useSelector((state: RootState) => state.animals.animals);
  const cartAnimals = animals.filter((animal) => cartIds.includes(animal.id));
  const [checkout, setCheckout] =  useState<boolean>(false);
  const totalPrice = cartAnimals.reduce(
    (sum, animal) => sum + animal.priceUSD,
    0,
  );

  const handleBuyNow = (animalId: number, animalName: string) => {
    alert(`🎉 Congratulations! You have successfully purchased ${animalName}!`);
    dispatch(removeFromCart(animalId));
  };


  const handleCheckout = () => {
    if (cartAnimals.length === 0) return;

    setCheckout(true);
    const animalNames = cartAnimals.map((animal) => animal.name).join(", ");
    alert(
      `🎉 Congratulations! You have successfully purchased: ${animalNames}!`,
    );
    dispatch(clearCart());
    setCheckout(false);
  };

  if (cartAnimals.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center">
          <span className="text-amber-500 text-sm font-medium uppercase tracking-wider">
            Your Selection
          </span>
          <h2 className="text-3xl font-playfair font-bold text-stone-700 mt-2">
            Shopping Cart
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-amber-400 to-amber-500 mx-auto mt-4 mb-8 rounded-full" />
        </div>
        <div className="bg-white rounded-2xl border border-amber-100 p-16 text-center shadow-sm">
          <div className="text-6xl mb-4 opacity-50">🛒</div>
          <p className="text-stone-400">Your cart is empty</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-8">
        <span className="text-amber-500 text-sm font-medium uppercase tracking-wider">
          Your Selection
        </span>
        <h2 className="text-3xl font-playfair font-bold text-stone-700 mt-2">
          Shopping Cart
        </h2>
        <div className="w-16 h-0.5 bg-gradient-to-r from-amber-400 to-amber-500 mx-auto mt-4 rounded-full" />
      </div>

      <div className="space-y-4">
        {cartAnimals.map((animal) => (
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
                    {animal.categoryId === 1
                      ? "Dog"
                      : animal.categoryId === 2
                        ? "Cat"
                        : animal.categoryId === 3
                          ? "Bird"
                          : "Pet"}
                  </p>
                </div>
              </div>

              <div className="min-w-[100px]">
                <p className="text-xl font-bold text-amber-600">
                  ${animal.priceUSD}
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => handleBuyNow(animal.id, animal.name)}
                  className="px-5 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors text-sm font-medium"
                >
                  Buy Now
                </button>

                <button
                  onClick={() => dispatch(removeFromCart(animal.id))}
                  className="px-5 py-2 border border-stone-200 text-stone-500 hover:bg-rose-50 hover:text-rose-500 hover:border-rose-200 rounded-lg transition-colors text-sm font-medium"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-white rounded-xl border border-stone-100 p-6 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <span className="text-stone-500">Subtotal</span>
          <span className="text-lg font-semibold text-stone-700">
            ${totalPrice}
          </span>
        </div>
        <div className="flex justify-between items-center mb-4">
          <span className="text-stone-500">Shipping</span>
          <span className="text-lg font-semibold text-stone-700">Free</span>
        </div>
        <div className="border-t border-stone-100 pt-4 flex justify-between items-center mb-6">
          <span className="text-xl font-playfair font-bold text-stone-700">
            Total
          </span>
          <span className="text-2xl font-bold text-amber-600">
            ${totalPrice}
          </span>
        </div>
        <button
          className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-lg transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={handleCheckout}
          disabled={checkout}
        >
          {checkout ? "Processing..." : "Proceed to Checkout"}
        </button>
      </div>
    </div>
  );
};

export default Cart;
