// import type { RootState } from "../../../store/slices";
// import { useDispatch, useSelector } from "react-redux";
// import { loadCategories } from "../../../utils/localStorage";
// import { useEffect, useState } from "react";
// import type { Category } from "../../../types";
// import {
//   deleteAnimal,
//   setSelectedAnimal,
// } from "../../../store/slices/animalSlice";

// interface AnimalDetailProps {
//   animalId: number;
//   setActiveTab: (tab: string) => void;
//   setActiveTab2: (tab2: string) => void;
// }

// const AnimalDetail = ({
//   animalId,
//   setActiveTab,
//   setActiveTab2,
// }: AnimalDetailProps) => {
//   const dispatch = useDispatch();
//   const animal = useSelector((state: RootState) =>
//     state.animals.animals.find((a) => a.id === animalId),
//   );
//   const [categories, setCategories] = useState<Category[]>([]);
//   const [isDeleting, setIsDeleting] = useState(false);

//   useEffect(() => {
//     const storedCategories = loadCategories();
//     setCategories(storedCategories);
//   }, []);

//   const findCategoryTitle = (categoryId: number) => {
//     const category = categories.find((c) => c.id === categoryId);
//     return category ? category.title : "No category";
//   };

//   const handleDelete = () => {
//     setIsDeleting(true);
//     setTimeout(() => {
//       dispatch(deleteAnimal(animalId));
//       dispatch(setSelectedAnimal(null));
//       setActiveTab("All Pets");
//       setActiveTab2("Add New Pet");
//     }, 300);
//   };

//   if (!animal) {
//     return (
//       <div className="text-center py-20 text-[#d4a055] text-sm">
//         Animal not found
//       </div>
//     );
//   }

//   return (
//     <div className="w-full max-w-5xl mx-auto">
//       <div
//         className={`bg-gradient-to-br from-[#0f2418] to-[#0a1a12] rounded-2xl border border-[#d4a055]/15 overflow-hidden shadow-[0_0_50px_rgba(90,158,107,0.08)] transition-all duration-500 ${isDeleting ? "opacity-0 scale-95" : "opacity-100 scale-100"}`}
//       >
//         {/* Hero Section */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
//           {/* Image Section */}
//           <div className="bg-gradient-to-br from-[#0a1a12] to-[#0f2418] flex items-center justify-center p-12 relative overflow-hidden">
//             <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#d4a055]/8 via-transparent to-transparent" />
//             <span className="text-8xl md:text-9xl transform hover:scale-110 transition-transform duration-700">
//               {animal.image}
//             </span>
//           </div>

//           {/* Info Section */}
//           <div className="p-8 md:p-10 space-y-6">
//             <div>
//               <h1 className="text-3xl md:text-4xl font-bold text-white/90 mb-2">
//                 {animal.name}
//               </h1>
//               <div className="flex items-center gap-2">
//                 <span className="text-xs px-3 py-1 rounded-full bg-[#d4a055]/8 border border-[#d4a055]/15 text-[#d4a055]">
//                   {findCategoryTitle(animal.categoryId)}
//                 </span>
//                 {animal.isPopular && (
//                   <span className="text-xs flex items-center gap-1 text-[#c4a34a]">
//                     <span className="animate-pulse">⭐</span> Popular
//                   </span>
//                 )}
//               </div>
//             </div>

//             {/* Stats Grid */}
//             <div className="grid grid-cols-3 gap-4 py-4">
//               <div className="bg-[#0a1a12]/50 rounded-xl p-3 border border-[#d4a055]/10">
//                 <p className="text-[10px] font-mono text-[#9aa39a] uppercase tracking-wider">
//                   USD
//                 </p>
//                 <p className="text-2xl font-bold text-[#c4a34a] mt-1">
//                   ${animal.priceUSD}
//                 </p>
//               </div>
//               <div className="bg-[#0a1a12]/50 rounded-xl p-3 border border-[#5a9e6b]/10">
//                 <p className="text-[10px] font-mono text-[#9aa39a] uppercase tracking-wider">
//                   GEL
//                 </p>
//                 <p className="text-2xl font-bold text-[#5a9e6b] mt-1">
//                   ₾{animal.priceGEL}
//                 </p>
//               </div>
//               <div className="bg-[#0a1a12]/50 rounded-xl p-3 border border-[#c4a34a]/10">
//                 <p className="text-[10px] font-mono text-[#9aa39a] uppercase tracking-wider">
//                   Stock
//                 </p>
//                 <p className="text-2xl font-bold text-white/80 mt-1">
//                   {animal.stock}
//                 </p>
//               </div>
//             </div>

//             {/* Stock Status */}
//             <div className="flex items-center gap-2">
//               <div
//                 className={`relative w-2 h-2 rounded-full ${
//                   animal.stock > 5
//                     ? "bg-[#5a9e6b]"
//                     : animal.stock > 0
//                       ? "bg-[#c4a34a]"
//                       : "bg-[#b55a4a]"
//                 }`}
//               >
//                 <div
//                   className={`absolute inset-0 rounded-full animate-ping ${
//                     animal.stock > 0 ? "bg-[#5a9e6b]/60" : "bg-[#b55a4a]/60"
//                   }`}
//                 />
//               </div>
//               <span className="text-xs text-[#9aa39a]">
//                 {animal.stock > 0
//                   ? `${animal.stock} units available`
//                   : "Currently out of stock"}
//               </span>
//             </div>
//           </div>
//         </div>

//         {/* Description Section */}
//         <div className="border-t border-[#d4a055]/10 p-8 md:p-10">
//           <h3 className="text-[10px] font-mono text-[#d4a055] uppercase tracking-wider mb-3">
//             About
//           </h3>
//           <p className="text-[#9aa39a] leading-relaxed text-sm md:text-base">
//             {animal.description}
//           </p>
//         </div>

//         {/* Action Buttons */}
//         <div className="border-t border-[#d4a055]/10 p-6 flex justify-center gap-4">
//           <button
//             onClick={() => {
//               setActiveTab("Edit Pet");
//               setActiveTab2("Back to Pets");
//             }}
//             className="px-8 py-2.5 text-sm font-semibold bg-gradient-to-r from-[#5a9e6b] to-[#4a8e5b] text-white rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(90,158,107,0.3)] hover:shadow-[0_0_30px_rgba(90,158,107,0.4)] hover:scale-105"
//           >
//             Edit Pet
//           </button>
//           <button
//             onClick={handleDelete}
//             className="px-8 py-2.5 text-sm font-semibold border border-[#b55a4a]/30 text-[#b55a4a] hover:text-[#b55a4a]/80 hover:border-[#b55a4a]/50 rounded-full transition-all duration-300"
//           >
//             Delete Pet
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AnimalDetail;

// // src/admin/components/AnimalDetail/AnimalDetail.tsx
// import type { RootState } from "../../../store/slices";
// import { useDispatch, useSelector } from "react-redux";
// import { loadCategories } from "../../../utils/localStorage";
// import { useEffect, useState } from "react";
// import type { Category } from "../../../types";
// import { deleteAnimal, setSelectedAnimal } from "../../../store/slices/animalSlice";

// interface AnimalDetailProps {
//   animalId: number;
//   setActiveTab: (tab: string) => void;
//   setActiveTab2: (tab2: string) => void;
// }

// const AnimalDetail = ({ animalId, setActiveTab, setActiveTab2 }: AnimalDetailProps) => {
//   const dispatch = useDispatch();
//   const animal = useSelector((state: RootState) => state.animals.animals.find((a) => a.id === animalId));
//   const [categories, setCategories] = useState<Category[]>([]);
//   const [isDeleting, setIsDeleting] = useState(false);

//   useEffect(() => {
//     const storedCategories = loadCategories();
//     setCategories(storedCategories);
//   }, []);

//   const findCategoryTitle = (categoryId: number) => {
//     const category = categories.find((c) => c.id === categoryId);
//     return category ? category.title : "No category";
//   };

//   const handleDelete = () => {
//     setIsDeleting(true);
//     setTimeout(() => {
//       dispatch(deleteAnimal(animalId));
//       dispatch(setSelectedAnimal(null));
//       setActiveTab("All Pets");
//       setActiveTab2("Add New Pet");
//     }, 300);
//   };

//   if (!animal) {
//     return <div className="text-center py-20 text-stone-400 text-sm">Animal not found</div>;
//   }

//   return (
//     <div className="w-full max-w-5xl mx-auto">
//       <div className={`bg-white rounded-2xl border border-amber-100 overflow-hidden shadow-md transition-all duration-500 ${isDeleting ? "opacity-0 scale-95" : "opacity-100 scale-100"}`}>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
//           <div className="bg-amber-50/30 flex items-center justify-center p-8 relative overflow-hidden min-h-[300px]">
//             <img src={animal.image} alt={animal.name} className="w-full h-full object-cover rounded-xl shadow-sm" />
//           </div>
//           <div className="p-8 md:p-10 space-y-6">
//             <div>
//               <h1 className="text-3xl md:text-4xl font-playfair font-light text-stone-700 mb-2">{animal.name}</h1>
//               <div className="flex items-center gap-2">
//                 <span className="text-xs px-3 py-1 rounded-full bg-amber-50 text-amber-600">{findCategoryTitle(animal.categoryId)}</span>
//                 {animal.isPopular && <span className="text-xs flex items-center gap-1 text-amber-500"><span>⭐</span> Popular</span>}
//               </div>
//             </div>
//             <div className="grid grid-cols-3 gap-4 py-4">
//               <div className="bg-amber-50/30 rounded-xl p-3 text-center">
//                 <p className="text-[10px] font-mono text-stone-400 uppercase tracking-wider">USD</p>
//                 <p className="text-2xl font-bold text-amber-600 mt-1">${animal.priceUSD}</p>
//               </div>
//               <div className="bg-amber-50/30 rounded-xl p-3 text-center">
//                 <p className="text-[10px] font-mono text-stone-400 uppercase tracking-wider">GEL</p>
//                 <p className="text-2xl font-bold text-stone-600 mt-1">₾{animal.priceGEL}</p>
//               </div>
//               <div className="bg-amber-50/30 rounded-xl p-3 text-center">
//                 <p className="text-[10px] font-mono text-stone-400 uppercase tracking-wider">Stock</p>
//                 <p className="text-2xl font-bold text-stone-600 mt-1">{animal.stock}</p>
//               </div>
//             </div>
//             <div className="flex items-center gap-2">
//               <div className={`w-1.5 h-1.5 rounded-full ${animal.stock > 5 ? "bg-emerald-500" : animal.stock > 0 ? "bg-amber-500" : "bg-rose-400"}`} />
//               <span className="text-xs text-stone-400">{animal.stock > 0 ? `${animal.stock} units available` : "Currently out of stock"}</span>
//             </div>
//           </div>
//         </div>
//         <div className="border-t border-amber-100 p-8 md:p-10">
//           <h3 className="text-[10px] font-mono text-amber-500 uppercase tracking-wider mb-3">About</h3>
//           <p className="text-stone-500 leading-relaxed text-sm md:text-base">{animal.description}</p>
//         </div>
//         <div className="border-t border-amber-100 p-6 flex justify-center gap-4">
//           <button onClick={() => { setActiveTab("Edit Pet"); setActiveTab2("Back to Pets"); }} className="px-8 py-2.5 text-sm bg-gradient-to-r from-amber-600 to-amber-500 text-white rounded-full transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105">Edit Pet</button>
//           <button onClick={handleDelete} className="px-8 py-2.5 text-sm border border-rose-200 text-rose-400 hover:bg-rose-50 hover:text-rose-500 rounded-full transition-all duration-300">Delete Pet</button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AnimalDetail;

import type { RootState } from "../../../store/slices";
import { useDispatch, useSelector } from "react-redux";
import { loadCategories } from "../../../utils/localStorage";
import { useEffect, useState } from "react";
import type { Category } from "../../../types";
import {
  deleteAnimal,
  setSelectedAnimal,
} from "../../../store/slices/animalSlice";

interface AnimalDetailProps {
  animalId: number;
  setActiveTab: (tab: string) => void;
  setActiveTab2: (tab2: string) => void;
}

const AnimalDetail = ({
  animalId,
  setActiveTab,
  setActiveTab2,
}: AnimalDetailProps) => {
  const dispatch = useDispatch();
  const animal = useSelector((state: RootState) =>
    state.animals.animals.find((a) => a.id === animalId),
  );
  const [categories, setCategories] = useState<Category[]>([]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const storedCategories = loadCategories();
    setCategories(storedCategories);
  }, []);

  const findCategoryTitle = (categoryId: number) => {
    const category = categories.find((c) => c.id === categoryId);
    return category ? category.title : "No category";
  };

  const handleDelete = () => {
    setIsDeleting(true);
    setTimeout(() => {
      dispatch(deleteAnimal(animalId));
      dispatch(setSelectedAnimal(null));
      setActiveTab("All Pets");
      setActiveTab2("Add New Pet");
    }, 300);
  };

  if (!animal) {
    return (
      <div className="text-center py-20 text-stone-400 text-sm">
        Animal not found
      </div>
    );
  }

  return (
    <div className="w-full max-w-5xl mx-auto">
      <div
        className={`bg-white rounded-2xl border border-amber-100 overflow-hidden shadow-md transition-all duration-500 ${isDeleting ? "opacity-0 scale-95" : "opacity-100 scale-100"}`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          <div className="bg-amber-50/30 flex items-center justify-center p-8 relative overflow-hidden min-h-[300px]">
            <img
              src={animal.image}
              alt={animal.name}
              loading="eager"
              className="w-full h-full object-cover rounded-xl shadow-sm"
              onError={(e) => {
                e.currentTarget.src =
                  "https://placehold.co/800x800/fef3c7/78350f?text=Pet";
              }}
            />
          </div>
          <div className="p-8 md:p-10 space-y-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-playfair font-light text-stone-700 mb-2">
                {animal.name}
              </h1>
              <div className="flex items-center gap-2">
                <span className="text-xs px-3 py-1 rounded-full bg-amber-50 text-amber-600">
                  {findCategoryTitle(animal.categoryId)}
                </span>
                {animal.isPopular && (
                  <span className="text-xs flex items-center gap-1 text-amber-500">
                    <span>⭐</span> Popular
                  </span>
                )}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 py-4">
              <div className="bg-amber-50/30 rounded-xl p-3 text-center">
                <p className="text-[10px] font-mono text-stone-400 uppercase tracking-wider">
                  USD
                </p>
                <p className="text-2xl font-bold text-amber-600 mt-1">
                  ${animal.priceUSD}
                </p>
              </div>
              <div className="bg-amber-50/30 rounded-xl p-3 text-center">
                <p className="text-[10px] font-mono text-stone-400 uppercase tracking-wider">
                  GEL
                </p>
                <p className="text-2xl font-bold text-stone-600 mt-1">
                  ₾{animal.priceGEL}
                </p>
              </div>
              <div className="bg-amber-50/30 rounded-xl p-3 text-center">
                <p className="text-[10px] font-mono text-stone-400 uppercase tracking-wider">
                  Stock
                </p>
                <p className="text-2xl font-bold text-stone-600 mt-1">
                  {animal.stock}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div
                className={`w-1.5 h-1.5 rounded-full ${animal.stock > 5 ? "bg-emerald-500" : animal.stock > 0 ? "bg-amber-500" : "bg-rose-400"}`}
              />
              <span className="text-xs text-stone-400">
                {animal.stock > 0
                  ? `${animal.stock} units available`
                  : "Currently out of stock"}
              </span>
            </div>
          </div>
        </div>
        <div className="border-t border-amber-100 p-8 md:p-10">
          <h3 className="text-[10px] font-mono text-amber-500 uppercase tracking-wider mb-3">
            About
          </h3>
          <p className="text-stone-500 leading-relaxed text-sm md:text-base">
            {animal.description}
          </p>
        </div>
        <div className="border-t border-amber-100 p-6 flex justify-center gap-4">
          <button
            onClick={() => {
              setActiveTab("Edit Pet");
              setActiveTab2("Back to Pets");
            }}
            className="px-8 py-2.5 text-sm bg-gradient-to-r from-amber-600 to-amber-500 text-white rounded-full transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105"
          >
            Edit Pet
          </button>
          <button
            onClick={handleDelete}
            className="px-8 py-2.5 text-sm border border-rose-200 text-rose-400 hover:bg-rose-50 hover:text-rose-500 rounded-full transition-all duration-300"
          >
            Delete Pet
          </button>
        </div>
      </div>
    </div>
  );
};

export default AnimalDetail;