// import { useEffect, useState } from "react";
// import { loadAnimals, loadCategories } from "../../utils/localStorage";
// import type { Animal, Category } from "../../types";

// const Home = () => {
//   const [animals, setAnimals] = useState<Animal[]>([]);
//   const [categories, setCategories] = useState<Category[]>([]);
//   const [currentIndex, setCurrentIndex] = useState(0);

//   useEffect(() => {
//     setAnimals(loadAnimals());
//     setCategories(loadCategories());
//   }, []);

//   // ავტომატური სლაიდერი
//   useEffect(() => {
//     if (animals.length > 1) {
//       const interval = setInterval(() => {
//         setCurrentIndex((prev) => (prev + 1) % animals.length); //როდესაც ბოლო ელემენტზე მივალთ, prev+1 იქნება animal.length ტოლი, და ნაშთი 0, შესაბამისად, 0 გახდება currentIndex, დავბრუნდებით პირველ ქარდზე

//      //   console.log(currentIndex);
//       }, 4000); // ყოველ 4 წამში გადადის
//       return () => clearInterval(interval);
//     }
//   }, [animals]);

//   const findCategory = (catId: number) => {
// //console.log(catId);
// const category = categories.find((cat) => cat.id === catId);
//  return category ? category.title : "pet";
//   }
//   return (
//     <div className="max-w-full mx-auto px-4 py-8">
//       {/* Slider Section */}
//       <div className="relative w-full h-80 mb-12 overflow-hidden">
//         {animals.map((animal, index) => {
//           const isActive = index === currentIndex;
//           return (
//             <div
//               key={animal.id}
//               className={`absolute top-0 left-0 w-full h-full transition-all duration-1000 ease-in-out ${
//                 isActive
//                   ? "translate-x-0 opacity-100"
//                   : index < currentIndex
//                     ? "-translate-x-full opacity-0"
//                     : "translate-x-full opacity-0"
//               }`}
//             >
//               <div className="bg-white rounded-xl shadow-md overflow-hidden w-full h-full flex flex-col">
//                 <div className="h-48 bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center">
//                   <span className="text-6xl">{animal.image}</span>
//                 </div>
//                 <div className="p-6 flex-1 flex flex-col justify-between">
//                   <h3 className="text-2xl font-bold text-gray-800">
//                     {animal.name}
//                   </h3>
//                   <p className="mt-2 text-gray-500 text-sm line-clamp-2">
//                     {animal.description}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       {/* Pets Grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//         {animals.map((animal) => (
//           <div
//             key={animal.id}
//             className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow"
//           >
//             <div className="h-48 bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center">
//               <span className="text-6xl">{animal.image}</span>
//             </div>
//             <div className="p-4">
//               <h3 className="text-lg font-bold text-gray-800">
//                 {animal.name} - {findCategory(animal.categoryId)}
//               </h3>
//               <p>{animal.priceUSD}</p>
//               <p>🖤</p>
//               <p>🛒</p>
//               <p className="mt-2 text-gray-500 text-sm line-clamp-2">
//                 {animal.description}
//               </p>
//               <button className="mt-4 w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
//                  Details
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Home;

// import { useEffect, useState } from "react";
// import { loadAnimals, loadCategories } from "../../utils/localStorage";
// import type { Animal, Category } from "../../types";

// const Home = () => {
//   const [animals, setAnimals] = useState<Animal[]>([]);
//   const [categories, setCategories] = useState<Category[]>([]);
//   const [currentIndex, setCurrentIndex] = useState(0);

//   useEffect(() => {
//     setAnimals(loadAnimals());
//     setCategories(loadCategories());
//   }, []);

//   useEffect(() => {
//     if (animals.length > 1) {
//       const interval = setInterval(() => {
//         setCurrentIndex((prev) => (prev + 1) % animals.length);
//       }, 5000);
//       return () => clearInterval(interval);
//     }
//   }, [animals]);

//   const findCategory = (catId: number) => {
//     const category = categories.find((cat) => cat.id === catId);
//     return category ? category.title : "pet";
//   };

//   if (animals.length === 0) {
//     return (
//       <div className="flex justify-center items-center h-96">
//         <div className="w-12 h-12 border-3 border-amber-200 border-t-amber-500 rounded-full animate-spin" />
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
//       {/* Hero Slider */}
//       <div className="relative w-full h-[400px] md:h-[500px] mb-16 rounded-2xl overflow-hidden shadow-2xl">
//         {animals.map((animal, index) => {
//           const isActive = index === currentIndex;
//           return (
//             <div
//               key={animal.id}
//               className={`absolute inset-0 transition-all duration-1000 ease-out ${
//                 isActive ? "opacity-100 scale-100" : "opacity-0 scale-105"
//               }`}
//             >
//               <div className="relative w-full h-full">
//                 <img
//                   src={animal.image}
//                   alt={animal.name}
//                   className="w-full h-full object-cover"
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
//                 <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 text-white">
//                   <div className="max-w-2xl">
//                     <span className="inline-block px-3 py-1 bg-amber-500/90 backdrop-blur-sm rounded-full text-xs font-medium mb-3">
//                       {findCategory(animal.categoryId)}
//                     </span>
//                     <h2 className="text-3xl md:text-5xl font-playfair font-bold mb-3">
//                       {animal.name}
//                     </h2>
//                     <p className="text-white/90 text-sm md:text-base line-clamp-2">
//                       {animal.description}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           );
//         })}

//         {/* Slider Navigation */}
//         <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2">
//           {animals.map((_, idx) => (
//             <button
//               key={idx}
//               onClick={() => setCurrentIndex(idx)}
//               className={`transition-all duration-300 rounded-full ${
//                 idx === currentIndex
//                   ? "w-8 h-1.5 bg-white"
//                   : "w-4 h-1.5 bg-white/40 hover:bg-white/60"
//               }`}
//             />
//           ))}
//         </div>

//         {/* Arrows */}
//         <button
//           onClick={() =>
//             setCurrentIndex(
//               (prev) => (prev - 1 + animals.length) % animals.length,
//             )
//           }
//           className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/40 transition-all"
//         >
//           <svg
//             className="w-5 h-5 text-white"
//             fill="none"
//             viewBox="0 0 24 24"
//             stroke="currentColor"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth={2}
//               d="M15 19l-7-7 7-7"
//             />
//           </svg>
//         </button>
//         <button
//           onClick={() => setCurrentIndex((prev) => (prev + 1) % animals.length)}
//           className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/40 transition-all"
//         >
//           <svg
//             className="w-5 h-5 text-white"
//             fill="none"
//             viewBox="0 0 24 24"
//             stroke="currentColor"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth={2}
//               d="M9 5l7 7-7 7"
//             />
//           </svg>
//         </button>
//       </div>

//       {/* Section Title */}
//       <div className="text-center mb-12">
//         <span className="text-amber-500 text-sm font-medium uppercase tracking-wider">
//           Our Family
//         </span>
//         <h2 className="text-3xl md:text-4xl font-playfair font-bold text-stone-700 mt-2">
//           Meet Our Beloved Pets
//         </h2>
//         <div className="w-16 h-0.5 bg-gradient-to-r from-amber-400 to-amber-500 mx-auto mt-4 rounded-full" />
//       </div>

//       {/* Pets Grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//         {animals.slice(0, 8).map((animal) => (
//           <div
//             key={animal.id}
//             className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-500 overflow-hidden card-hover"
//           >
//             <div className="relative h-56 overflow-hidden">
//               <img
//                 src={animal.image}
//                 alt={animal.name}
//                 className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//               {animal.isPopular && (
//                 <div className="absolute top-3 right-3">
//                   <span className="px-2 py-1 bg-amber-500 text-white text-xs rounded-full shadow-md flex items-center gap-1">
//                     <span>⭐</span> Popular
//                   </span>
//                 </div>
//               )}
//             </div>
//             <div className="p-4">
//               <div className="flex justify-between items-start mb-1">
//                 <h3 className="text-lg font-playfair font-bold text-stone-700 group-hover:text-amber-600 transition-colors">
//                   {animal.name}
//                 </h3>
//                 <span className="text-xs text-stone-400 bg-stone-50 px-2 py-0.5 rounded-full">
//                   {findCategory(animal.categoryId)}
//                 </span>
//               </div>
//               <p className="text-xl font-bold text-amber-600 mt-2">
//                 ${animal.priceUSD}
//               </p>
//               <div className="flex gap-2 mt-4">
//                 <button className="flex-1 py-2 border border-stone-200 rounded-lg text-stone-500 hover:bg-rose-50 hover:text-rose-500 hover:border-rose-200 transition-all flex items-center justify-center gap-1">
//                   <span>🤍</span>
//                   <span className="text-sm">Like</span>
//                 </button>
//                 <button className="flex-1 py-2 border border-stone-200 rounded-lg text-stone-500 hover:bg-amber-50 hover:text-amber-600 hover:border-amber-200 transition-all flex items-center justify-center gap-1">
//                   <span>🛒</span>
//                   <span className="text-sm">Cart</span>
//                 </button>
//               </div>
//               <button className="mt-3 w-full py-2 bg-stone-700 text-white rounded-lg hover:bg-stone-600 transition-colors text-sm font-medium">
//                 View Details
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Home;

import { useEffect, useState } from "react";
import { loadAnimals, loadCategories } from "../../utils/localStorage";
import type { Animal, Category } from "../../types";
import { useDispatch, useSelector } from "react-redux";
import {
  setActivePage,
  toggleCart,
  toggleWishlist,
} from "../../store/slices/ClientSlice";
import { setSelectedAnimal } from "../../store/slices/animalSlice";
import type { RootState } from "../../store/slices";

const Home = () => {
  const dispatch = useDispatch();
  const wishlist = useSelector((state: RootState) => state.client.wishlist);
  const cart = useSelector((state: RootState) => state.client.cart);

  const [animals, setAnimals] = useState<Animal[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setAnimals(loadAnimals());
    setCategories(loadCategories());
  }, []);

  useEffect(() => {
    if (animals.length > 1) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % animals.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [animals]);

  const findCategory = (catId: number) => {
    const category = categories.find((cat) => cat.id === catId);
    return category ? category.title : "pet";
  };

  if (animals.length === 0) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="w-12 h-12 border-3 border-amber-200 border-t-amber-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Hero Slider */}
      <div className="relative w-full h-[400px] md:h-[500px] mb-16 rounded-2xl overflow-hidden shadow-2xl">
        {animals.map((animal, index) => {
          const isActive = index === currentIndex;
          return (
            <div
              key={animal.id}
              className={`absolute inset-0 transition-all duration-1000 ease-out ${
                isActive ? "opacity-100 scale-100" : "opacity-0 scale-105"
              }`}
            >
              <div className="relative w-full h-full">
                <img
                  src={animal.image}
                  alt={animal.name}
                  loading="eager"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://placehold.co/1200x800/fef3c7/78350f?text=Pet";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 text-white">
                  <div className="max-w-2xl">
                    <span className="inline-block px-3 py-1 bg-amber-500/90 backdrop-blur-sm rounded-full text-xs font-medium mb-3">
                      {findCategory(animal.categoryId)}
                    </span>
                    <h2 className="text-3xl md:text-5xl font-playfair font-bold mb-3">
                      {animal.name}
                    </h2>
                    <p className="text-white/90 text-sm md:text-base line-clamp-2">
                      {animal.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2">
          {animals.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`transition-all duration-300 rounded-full ${
                idx === currentIndex
                  ? "w-8 h-1.5 bg-white"
                  : "w-4 h-1.5 bg-white/40 hover:bg-white/60"
              }`}
            />
          ))}
        </div>

        <button
          onClick={() =>
            setCurrentIndex(
              (prev) => (prev - 1 + animals.length) % animals.length,
            )
          }
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/40 transition-all"
        >
          <svg
            className="w-5 h-5 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
        <button
          onClick={() => setCurrentIndex((prev) => (prev + 1) % animals.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/40 transition-all"
        >
          <svg
            className="w-5 h-5 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>

      <div className="text-center mb-12">
        <span className="text-amber-500 text-sm font-medium uppercase tracking-wider">
          Our Family
        </span>
        <h2 className="text-3xl md:text-4xl font-playfair font-bold text-stone-700 mt-2">
          Meet Our Beloved Pets
        </h2>
        <div className="w-16 h-0.5 bg-gradient-to-r from-amber-400 to-amber-500 mx-auto mt-4 rounded-full" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {animals.map((animal) => (
          <div
            key={animal.id}
            className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-500 overflow-hidden card-hover"
          >
            <div className="relative h-56 overflow-hidden bg-amber-50">
              <img
                src={animal.image}
                alt={animal.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                onError={(e) => {
                  e.currentTarget.src =
                    "https://placehold.co/500x500/fef3c7/78350f?text=Pet";
                }}
              />
              {animal.isPopular && (
                <div className="absolute top-3 right-3">
                  <span className="px-2 py-1 bg-amber-500 text-white text-xs rounded-full shadow-md flex items-center gap-1">
                    <span>⭐</span> Popular
                  </span>
                </div>
              )}
            </div>
            <div className="p-4">
              <div className="flex justify-between items-start mb-1">
                <h3 className="text-lg font-playfair font-bold text-stone-700 group-hover:text-amber-600 transition-colors">
                  {animal.name}
                </h3>
                <span className="text-xs text-stone-400 bg-stone-50 px-2 py-0.5 rounded-full">
                  {findCategory(animal.categoryId)}
                </span>
              </div>
              <p className="text-xl font-bold text-amber-600 mt-2">
                ${animal.priceUSD}
              </p>

              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => dispatch(toggleWishlist(animal.id))}
                  className={`flex-1 py-2 border rounded-lg transition-all duration-300 flex items-center justify-center gap-1 ${
                    wishlist.includes(animal.id)
                      ? "bg-rose-500 text-white border-rose-500 shadow-md scale-105"
                      : "border-stone-200 text-stone-500 hover:bg-rose-50 hover:text-rose-500 hover:border-rose-200"
                  }`}
                >
                  <span>{wishlist.includes(animal.id) ? "❤️" : "🤍"}</span>
                  <span className="text-sm">
                    {wishlist.includes(animal.id) ? "Liked" : "Like"}
                  </span>
                </button>

                <button
                  onClick={() => dispatch(toggleCart(animal.id))}
                  className={`flex-1 py-2 border rounded-lg transition-all duration-300 flex items-center justify-center gap-1 ${
                    cart.includes(animal.id)
                      ? "bg-amber-500 text-white border-amber-500 shadow-md scale-105"
                      : "border-stone-200 text-stone-500 hover:bg-amber-50 hover:text-amber-600 hover:border-amber-200"
                  }`}
                >
                  <span>🛒</span>
                  <span className="text-sm">
                    {cart.includes(animal.id) ? "Added" : "Cart"}
                  </span>
                </button>
              </div>

              <button
                className="mt-3 w-full py-2 bg-stone-700 text-white rounded-lg hover:bg-stone-600 transition-colors text-sm font-medium"
                onClick={() => {
                  dispatch(setSelectedAnimal(animal.id));
                  dispatch(setActivePage("PetCard"));
                }}
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;