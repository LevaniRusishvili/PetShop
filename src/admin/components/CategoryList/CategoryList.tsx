// import { defaultAnimals } from "../../../utils/localStorage";
// import { useDispatch, useSelector } from "react-redux";
// import type { RootState } from "../../../store/slices";
// import { deleteCategory } from "../../../store/slices/categoriesSlice";
// import { useState } from "react";

// interface CategoryListProps {
//   setActiveTab: (tab: string) => void;
//   setActiveTab2: (tab2: string) => void;
//   onEditCategory: (id: number) => void;
// }

// const CategoryList = ({
//   setActiveTab,
//   setActiveTab2,
//   onEditCategory,
// }: CategoryListProps) => {
//   const dispatch = useDispatch();
//   const { categories, loading, error } = useSelector(
//     (state: RootState) => state.categories,
//   );
//   const [hoveredId, setHoveredId] = useState<number | null>(null);

//   const deleteCategoryIfNeeded = (id: number, title: string) => {
//     const hasPets = defaultAnimals.some((animal) => animal.categoryId === id);
//     if (hasPets) {
//       alert(`❌ Cannot delete "${title}" - it has pets assigned`);
//       return;
//     }
//     if (window.confirm(`Delete "${title}"?`)) {
//       dispatch(deleteCategory(id));
//     }
//   };

//   const findCategoryPet = (categoryId: number) => {
//     return defaultAnimals.filter((animal) => animal.categoryId === categoryId);
//   };

//   const categoryColors = {
//     1: { gradient: "from-[#d4a055] to-[#b8893a]", icon: "🐕", glow: "#d4a055" },
//     2: { gradient: "from-[#5a9e6b] to-[#4a8e5b]", icon: "🐱", glow: "#5a9e6b" },
//     3: { gradient: "from-[#c4a34a] to-[#a88a3a]", icon: "🐦", glow: "#c4a34a" },
//     4: { gradient: "from-[#4a9e5a] to-[#3a7e4a]", icon: "🐟", glow: "#4a9e5a" },
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center py-40">
//         <div className="relative">
//           <div className="w-16 h-16 border-3 border-[#d4a055]/20 border-t-[#5a9e6b] rounded-full animate-spin" />
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="text-center py-20 text-[#d4a055] text-sm">{error}</div>
//     );
//   }

//   return (
//     <div className="w-full">
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//         {categories.map((category) => {
//           const petCount = findCategoryPet(category.id).length;
//           const canDelete = petCount === 0;
//           const colors =
//             categoryColors[category.id as keyof typeof categoryColors] ||
//             categoryColors[1];

//           return (
//             <div
//               key={category.id}
//               onMouseEnter={() => setHoveredId(category.id)}
//               onMouseLeave={() => setHoveredId(null)}
//               className="group"
//             >
//               <div className="relative rounded-2xl bg-gradient-to-br from-[#0f2418] to-[#0a1a12] border border-[#d4a055]/15 p-6 transition-all duration-500 hover:shadow-[0_0_30px_rgba(90,158,107,0.15)] hover:-translate-y-2">
//                 {/* Glowing Icon */}
//                 <div className="mb-4">
//                   <div
//                     className={`relative w-14 h-14 rounded-xl bg-gradient-to-br ${colors.gradient} flex items-center justify-center transition-all duration-300 group-hover:shadow-[0_0_20px_${colors.glow}]`}
//                   >
//                     <span className="text-2xl">{colors.icon}</span>
//                   </div>
//                 </div>

//                 <div className="space-y-3">
//                   <div className="flex items-start justify-between">
//                     <h3
//                       className={`text-xl font-bold transition-all duration-300 ${
//                         hoveredId === category.id
//                           ? `text-[${colors.glow}]`
//                           : "text-white/90"
//                       }`}
//                     >
//                       {category.title}
//                     </h3>
//                     <span
//                       className={`text-xs px-2 py-0.5 rounded-full transition-all duration-300 ${
//                         hoveredId === category.id
//                           ? `bg-[${colors.glow}]/15 text-[${colors.glow}] border border-[${colors.glow}]/20`
//                           : "bg-[#d4a055]/8 text-[#9aa39a]"
//                       }`}
//                     >
//                       {petCount} {petCount === 1 ? "pet" : "pets"}
//                     </span>
//                   </div>

//                   <p className="text-sm text-[#9aa39a] leading-relaxed line-clamp-2">
//                     {category.description}
//                   </p>

//                   <div className="flex items-center gap-2 pt-4">
//                     <button
//                       onClick={() => {
//                         onEditCategory(category.id);
//                         setActiveTab("Edit Category");
//                         setActiveTab2("Back to Categories");
//                       }}
//                       className={`flex-1 text-sm py-2.5 rounded-xl transition-all duration-300 ${
//                         hoveredId === category.id
//                           ? `bg-[${colors.glow}] text-white shadow-[0_0_15px_${colors.glow}]`
//                           : "bg-[#d4a055]/8 text-[#d4a055] hover:bg-[#d4a055]/15"
//                       }`}
//                     >
//                       Edit
//                     </button>
//                     <button
//                       onClick={() =>
//                         deleteCategoryIfNeeded(category.id, category.title)
//                       }
//                       disabled={!canDelete}
//                       className={`flex-1 text-sm py-2.5 rounded-xl transition-all duration-300 ${
//                         canDelete
//                           ? "bg-[#b55a4a]/10 text-[#b55a4a] hover:bg-[#b55a4a]/20"
//                           : "bg-[#9aa39a]/8 text-[#9aa39a]/40 cursor-not-allowed"
//                       }`}
//                     >
//                       Delete
//                     </button>
//                   </div>
//                 </div>

//                 {/* Glowing Border on Hover */}
//                 <div
//                   className={`absolute inset-0 rounded-2xl border-2 border-transparent transition-all duration-500 pointer-events-none ${
//                     hoveredId === category.id
//                       ? `border-[${colors.glow}]/30 shadow-[0_0_20px_${colors.glow}]`
//                       : ""
//                   }`}
//                 />
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// export default CategoryList;














// src/admin/components/CategoryList/CategoryList.tsx
import { defaultAnimals } from "../../../utils/localStorage";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../../store/slices";
import { deleteCategory } from "../../../store/slices/categoriesSlice";
import { useState } from "react";

interface CategoryListProps {
  setActiveTab: (tab: string) => void;
  setActiveTab2: (tab2: string) => void;
  onEditCategory: (id: number) => void;
}

const CategoryList = ({ setActiveTab, setActiveTab2, onEditCategory }: CategoryListProps) => {
  const dispatch = useDispatch();
  const { categories, loading, error } = useSelector((state: RootState) => state.categories);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const deleteCategoryIfNeeded = (id: number, title: string) => {
    const hasPets = defaultAnimals.some((animal) => animal.categoryId === id);
    if (hasPets) {
      alert(`❌ Cannot delete "${title}" - it has pets assigned`);
      return;
    }
    if (window.confirm(`Delete "${title}"?`)) {
      dispatch(deleteCategory(id));
    }
  };

  const findCategoryPet = (categoryId: number) => {
    return defaultAnimals.filter((animal) => animal.categoryId === categoryId);
  };

  if (loading) {
    return <div className="flex justify-center items-center py-40"><div className="w-10 h-10 border-3 border-amber-200 border-t-amber-500 rounded-full animate-spin" /></div>;
  }

  if (error) {
    return <div className="text-center py-20 text-stone-400 text-sm">{error}</div>;
  }

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {categories.map((category) => {
          const petCount = findCategoryPet(category.id).length;
          const canDelete = petCount === 0;
          return (
            <div key={category.id} onMouseEnter={() => setHoveredId(category.id)} onMouseLeave={() => setHoveredId(null)} className="group">
              <div className="relative rounded-xl bg-white border border-amber-100 p-6 transition-all duration-500 hover:shadow-xl hover:-translate-y-1 card-hover">
                <div className="mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-100 to-amber-50 flex items-center justify-center transition-all duration-300 group-hover:from-amber-200 group-hover:to-amber-100">
                    <span className="text-2xl">{category.id === 1 ? "🐕" : category.id === 2 ? "🐱" : category.id === 3 ? "🐦" : category.id === 4 ? "🐟" : "🐾"}</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <h3 className={`text-xl font-playfair font-semibold text-stone-700 transition-all duration-300 ${hoveredId === category.id ? "text-amber-600" : ""}`}>{category.title}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full transition-all duration-300 ${hoveredId === category.id ? "bg-amber-100 text-amber-600" : "bg-amber-50 text-stone-400"}`}>{petCount} {petCount === 1 ? 'pet' : 'pets'}</span>
                  </div>
                  <p className="text-sm text-stone-400 leading-relaxed line-clamp-2">{category.description}</p>
                  <div className="flex items-center gap-2 pt-4">
                    <button onClick={() => { onEditCategory(category.id); setActiveTab("Edit Category"); setActiveTab2("Back to Categories"); }} className="flex-1 text-sm py-2.5 rounded-xl bg-amber-50 text-amber-600 hover:bg-amber-100 transition-all duration-300">Edit</button>
                    <button onClick={() => deleteCategoryIfNeeded(category.id, category.title)} disabled={!canDelete} className={`flex-1 text-sm py-2.5 rounded-xl transition-all duration-300 ${canDelete ? "bg-rose-50 text-rose-400 hover:bg-rose-100 hover:text-rose-500" : "bg-stone-50 text-stone-300 cursor-not-allowed"}`}>Delete</button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryList;