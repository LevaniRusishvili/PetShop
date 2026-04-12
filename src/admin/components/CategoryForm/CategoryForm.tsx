// import { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import type { RootState } from "../../../store/slices";
// import {
//   addCategory,
//   updateCategory,
// } from "../../../store/slices/categoriesSlice";

// interface CategoryFormProps {
//   categoryId?: number;
//   setActiveTab?: (tab: string) => void;
//   setActiveTab2?: (tab2: string) => void;
// }

// const CategoryForm = ({
//   categoryId,
//   setActiveTab,
//   setActiveTab2,
// }: CategoryFormProps) => {
//   const dispatch = useDispatch();
//   const existingCategory = useSelector((state: RootState) =>
//     categoryId
//       ? state.categories.categories.find((c) => c.id === categoryId)
//       : null,
//   );
//   const [isFocused, setIsFocused] = useState<string | null>(null);

//   const [formData, setFormData] = useState({
//     title: "",
//     description: "",
//   });

//   useEffect(() => {
//     if (existingCategory) {
//       setFormData({
//         title: existingCategory.title,
//         description: existingCategory.description,
//       });
//     }
//   }, [existingCategory]);

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     const categoryData = {
//       id: categoryId || Date.now(),
//       title: formData.title,
//       description: formData.description,
//     };
//     if (categoryId) {
//       dispatch(updateCategory(categoryData));
//     } else {
//       dispatch(addCategory(categoryData));
//     }
//     if (setActiveTab && setActiveTab2) {
//       setActiveTab("All Categories");
//       setActiveTab2("Add New Category");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
//       <div className="relative rounded-2xl bg-gradient-to-br from-[#0f2418] to-[#0a1a12] border border-[#5a9e6b]/20 p-6 md:p-8 shadow-[0_0_50px_rgba(90,158,107,0.06)]">
//         {/* Header */}
//         <div className="flex items-center gap-3 mb-8 pb-4 border-b border-[#5a9e6b]/15">
//           <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-[#5a9e6b] to-[#4a8e5b] flex items-center justify-center shadow-[0_0_15px_rgba(90,158,107,0.3)]">
//             <span className="text-xl">{categoryId ? "✏️" : "📁"}</span>
//           </div>
//           <div>
//             <h2 className="text-2xl font-bold text-white/90">
//               {categoryId ? "Edit Category" : "New Category"}
//             </h2>
//             <p className="text-xs text-[#9aa39a] font-mono mt-0.5">
//               {categoryId ? "UPDATE EXISTING CATEGORY" : "ADD TO COLLECTION"}
//             </p>
//           </div>
//         </div>

//         <div className="space-y-5">
//           {/* Title */}
//           <div>
//             <label className="block text-xs font-mono text-[#5a9e6b] uppercase tracking-wider mb-2">
//               Category Title
//             </label>
//             <div
//               className={`relative transition-all duration-300 ${isFocused === "title" ? "scale-[1.02]" : ""}`}
//             >
//               <input
//                 type="text"
//                 value={formData.title}
//                 onChange={(e) =>
//                   setFormData({ ...formData, title: e.target.value })
//                 }
//                 onFocus={() => setIsFocused("title")}
//                 onBlur={() => setIsFocused(null)}
//                 required
//                 className="w-full px-4 py-3 bg-[#0a1a12] border border-[#5a9e6b]/25 rounded-xl focus:outline-none focus:border-[#5a9e6b] text-white/90 placeholder-[#9aa39a]/50 transition-all duration-300"
//                 placeholder="e.g., Dogs, Cats, Birds"
//               />
//               <div
//                 className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#5a9e6b] to-[#d4a055] rounded-full transition-transform duration-300 origin-left ${isFocused === "title" ? "scale-x-100" : "scale-x-0"}`}
//               />
//             </div>
//           </div>

//           {/* Description */}
//           <div>
//             <label className="block text-xs font-mono text-[#d4a055] uppercase tracking-wider mb-2">
//               Description
//             </label>
//             <div
//               className={`relative transition-all duration-300 ${isFocused === "description" ? "scale-[1.02]" : ""}`}
//             >
//               <textarea
//                 value={formData.description}
//                 onChange={(e) =>
//                   setFormData({ ...formData, description: e.target.value })
//                 }
//                 onFocus={() => setIsFocused("description")}
//                 onBlur={() => setIsFocused(null)}
//                 required
//                 rows={5}
//                 className="w-full px-4 py-3 bg-[#0a1a12] border border-[#d4a055]/25 rounded-xl focus:outline-none focus:border-[#d4a055] text-white/90 placeholder-[#9aa39a]/50 transition-all duration-300 resize-none"
//                 placeholder="Describe the category..."
//               />
//               <div
//                 className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#d4a055] via-[#c4a34a] to-[#5a9e6b] rounded-full transition-transform duration-300 origin-left ${isFocused === "description" ? "scale-x-100" : "scale-x-0"}`}
//               />
//             </div>
//           </div>
//         </div>

//         {/* Buttons */}
//         <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-[#5a9e6b]/15">
//           <button
//             type="button"
//             onClick={() => {
//               if (setActiveTab && setActiveTab2) {
//                 setActiveTab("All Categories");
//                 setActiveTab2("Add New Category");
//               }
//             }}
//             className="px-6 py-2.5 text-sm font-semibold text-[#9aa39a] hover:text-white/80 transition-all duration-300 rounded-full hover:bg-white/5"
//           >
//             Cancel
//           </button>
//           <button
//             type="submit"
//             className="relative group px-8 py-2.5 text-sm font-semibold bg-gradient-to-r from-[#5a9e6b] to-[#4a8e5b] text-white rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(90,158,107,0.3)] hover:shadow-[0_0_30px_rgba(90,158,107,0.4)] hover:scale-105 overflow-hidden"
//           >
//             <span className="relative z-10">
//               {categoryId ? "Update Category" : "Save Category"}
//             </span>
//             <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 bg-gradient-to-r from-[#c4a34a] to-[#5a9e6b] opacity-20" />
//           </button>
//         </div>
//       </div>
//     </form>
//   );
// };

// export default CategoryForm;













// src/admin/components/CategoryForm/CategoryForm.tsx
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../../store/slices";
import {
  addCategory,
  updateCategory,
} from "../../../store/slices/categoriesSlice";

interface CategoryFormProps {
  categoryId?: number;
  setActiveTab?: (tab: string) => void;
  setActiveTab2?: (tab2: string) => void;
}

const CategoryForm = ({
  categoryId,
  setActiveTab,
  setActiveTab2,
}: CategoryFormProps) => {
  const dispatch = useDispatch();
  const existingCategory = useSelector((state: RootState) =>
    categoryId
      ? state.categories.categories.find((c) => c.id === categoryId)
      : null,
  );
  const [isFocused, setIsFocused] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });

  useEffect(() => {
    if (existingCategory) {
      setFormData({
        title: existingCategory.title,
        description: existingCategory.description,
      });
    }
  }, [existingCategory]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const categoryData = {
      id: categoryId || Date.now(),
      title: formData.title,
      description: formData.description,
    };
    if (categoryId) {
      dispatch(updateCategory(categoryData));
    } else {
      dispatch(addCategory(categoryData));
    }
    if (setActiveTab && setActiveTab2) {
      setActiveTab("All Categories");
      setActiveTab2("Add New Category");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl border border-amber-100 p-6 md:p-8 shadow-md">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8 pb-4 border-b border-amber-100">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 flex items-center justify-center shadow-md">
            <span className="text-xl text-white">{categoryId ? "✏️" : "📁"}</span>
          </div>
          <div>
            <h2 className="text-2xl font-playfair font-light text-stone-700">
              {categoryId ? "Edit Category" : "New Category"}
            </h2>
            <p className="text-xs text-stone-400 font-mono mt-0.5">
              {categoryId ? "UPDATE EXISTING CATEGORY" : "ADD TO COLLECTION"}
            </p>
          </div>
        </div>

        <div className="space-y-5">
          {/* Title */}
          <div>
            <label className="block text-xs font-medium text-stone-400 uppercase tracking-wider mb-2">
              Category Title
            </label>
            <div
              className={`relative transition-all duration-300 ${isFocused === "title" ? "scale-[1.01]" : ""}`}
            >
              <input
                type="text"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                onFocus={() => setIsFocused("title")}
                onBlur={() => setIsFocused(null)}
                required
                className="w-full px-4 py-2.5 border border-amber-200 rounded-xl focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-200 text-stone-700 placeholder-stone-400 transition-all duration-300 text-sm"
                placeholder="e.g., Dogs, Cats, Birds"
              />
              <div
                className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-400 to-amber-500 rounded-full transition-transform duration-300 origin-left ${isFocused === "title" ? "scale-x-100" : "scale-x-0"}`}
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-medium text-stone-400 uppercase tracking-wider mb-2">
              Description
            </label>
            <div
              className={`relative transition-all duration-300 ${isFocused === "description" ? "scale-[1.01]" : ""}`}
            >
              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                onFocus={() => setIsFocused("description")}
                onBlur={() => setIsFocused(null)}
                required
                rows={5}
                className="w-full px-4 py-2.5 border border-amber-200 rounded-xl focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-200 text-stone-700 placeholder-stone-400 transition-all duration-300 resize-none text-sm"
                placeholder="Describe the category..."
              />
              <div
                className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 rounded-full transition-transform duration-300 origin-left ${isFocused === "description" ? "scale-x-100" : "scale-x-0"}`}
              />
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-amber-100">
          <button
            type="button"
            onClick={() => {
              if (setActiveTab && setActiveTab2) {
                setActiveTab("All Categories");
                setActiveTab2("Add New Category");
              }
            }}
            className="px-5 py-2 text-sm text-stone-400 hover:text-stone-600 transition-colors duration-300"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="relative group px-6 py-2 text-sm bg-gradient-to-r from-amber-600 to-amber-500 text-white rounded-full transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105 overflow-hidden"
          >
            <span className="relative z-10">
              {categoryId ? "Update Category" : "Save Category"}
            </span>
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 bg-gradient-to-r from-amber-400 to-amber-500 opacity-30" />
          </button>
        </div>
      </div>
    </form>
  );
};

export default CategoryForm;