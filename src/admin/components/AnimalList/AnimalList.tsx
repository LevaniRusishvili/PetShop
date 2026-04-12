// import { useEffect, useState } from "react";
// import type { Category } from "../../../types";
// import { loadCategories } from "../../../utils/localStorage";
// import { useDispatch, useSelector } from "react-redux";
// import type { RootState } from "../../../store/slices";
// import { setSelectedAnimal } from "../../../store/slices/animalSlice";

// const AnimalList = () => {
//   const dispatch = useDispatch();
//   const { animals, loading } = useSelector((state: RootState) => state.animals);
//   const [categories, setCategories] = useState<Category[]>([]);
//   const [hoveredId, setHoveredId] = useState<number | null>(null);

//   const findCategoryTitle = (categoryId: number) => {
//     const category = categories.find((c) => c.id === categoryId);
//     return category ? category.title : "No category";
//   };

//   useEffect(() => {
//     const storedCategories = loadCategories();
//     setCategories(storedCategories);
//   }, []);

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center py-40">
//         <div className="relative">
//           <div className="w-16 h-16 border-3 border-[#d4a055]/20 border-t-[#5a9e6b] rounded-full animate-spin" />
//           <div className="absolute inset-0 w-16 h-16 border-3 border-[#5a9e6b]/20 rounded-full animate-ping" />
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="w-full">
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//         {animals.map((animal) => (
//           <div
//             key={animal.id}
//             onClick={() => dispatch(setSelectedAnimal(animal.id))}
//             onMouseEnter={() => setHoveredId(animal.id)}
//             onMouseLeave={() => setHoveredId(null)}
//             className="group cursor-pointer"
//           >
//             <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0f2418] to-[#0a1a12] border border-[#d4a055]/15 transition-all duration-500 hover:shadow-[0_0_30px_rgba(90,158,107,0.2)] hover:-translate-y-2">
//               {/* Glow Effect on Hover */}
//               <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
//                 <div className="absolute inset-0 bg-gradient-to-r from-[#d4a055]/15 via-[#5a9e6b]/15 to-[#c4a34a]/15 blur-xl" />
//               </div>

//               {/* Image Area */}
//               <div className="relative aspect-square bg-gradient-to-br from-[#0a1a12] to-[#0f2418] flex items-center justify-center overflow-hidden">
//                 <span
//                   className={`text-7xl transition-all duration-700 ease-out ${
//                     hoveredId === animal.id ? "scale-110 rotate-3" : "scale-100"
//                   }`}
//                 >
//                   {animal.image}
//                 </span>
//                 {animal.isPopular && (
//                   <div className="absolute top-4 right-4">
//                     <div className="relative">
//                       <span className="absolute inset-0 animate-ping text-[#c4a34a] text-xl">
//                         ⭐
//                       </span>
//                       <span className="relative text-xl drop-shadow-[0_0_10px_rgba(196,163,74,0.3)]">
//                         ⭐
//                       </span>
//                     </div>
//                   </div>
//                 )}
//               </div>

//               {/* Content */}
//               <div className="relative p-5 space-y-3">
//                 <div className="flex items-start justify-between">
//                   <h3
//                     className={`text-xl font-bold transition-all duration-300 ${
//                       hoveredId === animal.id
//                         ? "text-[#d4a055]"
//                         : "text-white/90"
//                     }`}
//                   >
//                     {animal.name}
//                   </h3>
//                 </div>

//                 <div className="flex flex-wrap gap-2">
//                   <span className="text-xs px-2.5 py-1 rounded-full bg-[#d4a055]/8 border border-[#d4a055]/15 text-[#d4a055]">
//                     {findCategoryTitle(animal.categoryId)}
//                   </span>
//                 </div>

//                 <div className="flex items-baseline gap-3">
//                   <span className="text-2xl font-bold text-[#c4a34a]">
//                     ${animal.priceUSD}
//                   </span>
//                   <span className="text-sm text-[#9aa39a]">/</span>
//                   <span className="text-sm text-[#5a9e6b]">
//                     ₾{animal.priceGEL}
//                   </span>
//                 </div>

//                 <p className="text-sm text-[#9aa39a] line-clamp-2 leading-relaxed">
//                   {animal.description}
//                 </p>

//                 {/* Stock Indicator with Pulse */}
//                 <div className="flex items-center justify-between pt-3 border-t border-[#d4a055]/10">
//                   <div className="flex items-center gap-2">
//                     <div
//                       className={`relative w-2 h-2 rounded-full ${
//                         animal.stock > 5
//                           ? "bg-[#5a9e6b]"
//                           : animal.stock > 0
//                             ? "bg-[#c4a34a]"
//                             : "bg-[#b55a4a]"
//                       }`}
//                     >
//                       <div
//                         className={`absolute inset-0 rounded-full animate-ping ${
//                           animal.stock > 0
//                             ? "bg-[#5a9e6b]/60"
//                             : "bg-[#b55a4a]/60"
//                         }`}
//                       />
//                     </div>
//                     <span className="text-xs text-[#9aa39a]">
//                       {animal.stock > 0
//                         ? `${animal.stock} in stock`
//                         : "Out of stock"}
//                     </span>
//                   </div>
//                   <span
//                     className={`text-xs font-mono transition-all duration-300 ${
//                       hoveredId === animal.id
//                         ? "text-[#d4a055] translate-x-1"
//                         : "text-[#9aa39a]"
//                     }`}
//                   >
//                     VIEW →
//                   </span>
//                 </div>
//               </div>

//               {/* Bottom Electric Line */}
//               <div
//                 className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#d4a055] via-[#5a9e6b] to-[#c4a34a] transition-transform duration-500 origin-left ${
//                   hoveredId === animal.id ? "scale-x-100" : "scale-x-0"
//                 }`}
//               />
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default AnimalList;


























// // src/admin/components/AnimalList/AnimalList.tsx
// import { useEffect, useState } from "react";
// import type { Category } from "../../../types";
// import { loadCategories } from "../../../utils/localStorage";
// import { useDispatch, useSelector } from "react-redux";
// import type { RootState } from "../../../store/slices";
// import { setSelectedAnimal } from "../../../store/slices/animalSlice";

// const AnimalList = () => {
//   const dispatch = useDispatch();
//   const { animals, loading } = useSelector((state: RootState) => state.animals);
//   const [categories, setCategories] = useState<Category[]>([]);
//   const [hoveredId, setHoveredId] = useState<number | null>(null);

//   const findCategoryTitle = (categoryId: number) => {
//     const category = categories.find((c) => c.id === categoryId);
//     return category ? category.title : "No category";
//   };

//   useEffect(() => {
//     const storedCategories = loadCategories();
//     setCategories(storedCategories);
//   }, []);

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center py-40">
//         <div className="w-10 h-10 border-3 border-amber-200 border-t-amber-500 rounded-full animate-spin" />
//       </div>
//     );
//   }

//   return (
//     <div className="w-full">
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//         {animals.map((animal) => (
//           <div
//             key={animal.id}
//             onClick={() => dispatch(setSelectedAnimal(animal.id))}
//             onMouseEnter={() => setHoveredId(animal.id)}
//             onMouseLeave={() => setHoveredId(null)}
//             className="group cursor-pointer"
//           >
//             <div className="relative overflow-hidden rounded-xl bg-white border border-amber-100 transition-all duration-500 hover:shadow-xl hover:-translate-y-1 card-hover">
//               <div className="relative aspect-square bg-amber-50/30 overflow-hidden">
//                 <img
//                   src={animal.image}
//                   alt={animal.name}
//                   className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//                 />
//                 {animal.isPopular && (
//                   <div className="absolute top-3 right-3">
//                     <span className="px-2 py-1 bg-amber-500 text-white text-xs rounded-full shadow-md flex items-center gap-1">
//                       <span>⭐</span> Popular
//                     </span>
//                   </div>
//                 )}
//               </div>
//               <div className="p-4">
//                 <h3 className="text-lg font-playfair font-semibold text-stone-700 group-hover:text-amber-600 transition-colors">
//                   {animal.name}
//                 </h3>
//                 <div className="flex flex-wrap gap-2 mt-1">
//                   <span className="text-xs px-2 py-0.5 rounded-full bg-amber-50 text-amber-600">
//                     {findCategoryTitle(animal.categoryId)}
//                   </span>
//                 </div>
//                 <div className="flex items-baseline gap-2 mt-3">
//                   <span className="text-xl font-bold text-amber-600">${animal.priceUSD}</span>
//                   <span className="text-xs text-stone-400">/</span>
//                   <span className="text-sm text-stone-500">₾{animal.priceGEL}</span>
//                 </div>
//                 <p className="text-sm text-stone-400 line-clamp-2 mt-2">{animal.description}</p>
//                 <div className="flex items-center justify-between pt-3 mt-2 border-t border-amber-100">
//                   <div className="flex items-center gap-1.5">
//                     <div className={`w-1.5 h-1.5 rounded-full ${
//                       animal.stock > 5 ? "bg-emerald-500" : animal.stock > 0 ? "bg-amber-500" : "bg-rose-400"
//                     }`} />
//                     <span className="text-xs text-stone-400">{animal.stock > 0 ? `${animal.stock} in stock` : "Out of stock"}</span>
//                   </div>
//                   <span className={`text-xs font-medium transition-all duration-300 ${
//                     hoveredId === animal.id ? "text-amber-500 translate-x-1" : "text-stone-300"
//                   }`}>
//                     View →
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default AnimalList;








// src/admin/components/AnimalList/AnimalList.tsx
import { useEffect, useState } from "react";
import type { Category } from "../../../types";
import { loadCategories } from "../../../utils/localStorage";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../../store/slices";
import { setSelectedAnimal } from "../../../store/slices/animalSlice";

const AnimalList = () => {
  const dispatch = useDispatch();
  const { animals, loading } = useSelector((state: RootState) => state.animals);
  const [categories, setCategories] = useState<Category[]>([]);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const findCategoryTitle = (categoryId: number) => {
    const category = categories.find((c) => c.id === categoryId);
    return category ? category.title : "No category";
  };

  useEffect(() => {
    const storedCategories = loadCategories();
    setCategories(storedCategories);
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-40">
        <div className="w-10 h-10 border-3 border-amber-200 border-t-amber-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {animals.map((animal) => (
          <div
            key={animal.id}
            onClick={() => dispatch(setSelectedAnimal(animal.id))}
            onMouseEnter={() => setHoveredId(animal.id)}
            onMouseLeave={() => setHoveredId(null)}
            className="group cursor-pointer"
          >
            <div className="relative overflow-hidden rounded-xl bg-white border border-amber-100 transition-all duration-500 hover:shadow-xl hover:-translate-y-1">
              <div className="relative aspect-square bg-amber-50 overflow-hidden">
                <img
                  src={animal.image}
                  alt={animal.name}
                  loading="eager"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={(e) => {
                    e.currentTarget.src = "https://placehold.co/500x500/fef3c7/78350f?text=Pet";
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
                <h3 className="text-lg font-playfair font-semibold text-stone-700 group-hover:text-amber-600 transition-colors">
                  {animal.name}
                </h3>
                <div className="flex flex-wrap gap-2 mt-1">
                  <span className="text-xs px-2 py-0.5 rounded-full bg-amber-50 text-amber-600">
                    {findCategoryTitle(animal.categoryId)}
                  </span>
                </div>
                <div className="flex items-baseline gap-2 mt-3">
                  <span className="text-xl font-bold text-amber-600">${animal.priceUSD}</span>
                  <span className="text-xs text-stone-400">/</span>
                  <span className="text-sm text-stone-500">₾{animal.priceGEL}</span>
                </div>
                <p className="text-sm text-stone-400 line-clamp-2 mt-2">{animal.description}</p>
                <div className="flex items-center justify-between pt-3 mt-2 border-t border-amber-100">
                  <div className="flex items-center gap-1.5">
                    <div className={`w-1.5 h-1.5 rounded-full ${
                      animal.stock > 5 ? "bg-emerald-500" : animal.stock > 0 ? "bg-amber-500" : "bg-rose-400"
                    }`} />
                    <span className="text-xs text-stone-400">{animal.stock > 0 ? `${animal.stock} in stock` : "Out of stock"}</span>
                  </div>
                  <span className={`text-xs font-medium transition-all duration-300 ${
                    hoveredId === animal.id ? "text-amber-500 translate-x-1" : "text-stone-300"
                  }`}>
                    View →
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnimalList;