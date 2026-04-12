// import { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import type { RootState } from "../../../store/slices";
// import { addAnimal, updateAnimal } from "../../../store/slices/animalSlice";
// import {
//   convertUSDtoGEL,
//   convertGELtoUSD,
//   USD_TO_GEL_RATE,
// } from "../../../utils/currencyConverter";

// interface AnimalFormProps {
//   animalId?: number;
//   setActiveTab?: (tab: string) => void;
//   setActiveTab2?: (tab2: string) => void;
// }

// const AnimalForm = ({
//   animalId,
//   setActiveTab,
//   setActiveTab2,
// }: AnimalFormProps) => {
//   const dispatch = useDispatch();
//   const categories = useSelector(
//     (state: RootState) => state.categories.categories,
//   );
//   const existingAnimal = useSelector((state: RootState) =>
//     animalId ? state.animals.animals.find((a) => a.id === animalId) : null,
//   );
//   const [isFocused, setIsFocused] = useState<string | null>(null);

//   const [formData, setFormData] = useState({
//     name: "",
//     categoryId: "",
//     priceUSD: "",
//     priceGEL: "",
//     stock: "",
//     description: "",
//     isPopular: false,
//     image: "🐕",
//   });

//   useEffect(() => {
//     if (existingAnimal) {
//       setFormData({
//         name: existingAnimal.name,
//         categoryId: existingAnimal.categoryId.toString(),
//         priceUSD: existingAnimal.priceUSD.toString(),
//         priceGEL: existingAnimal.priceGEL.toString(),
//         stock: existingAnimal.stock.toString(),
//         description: existingAnimal.description,
//         isPopular: existingAnimal.isPopular,
//         image: existingAnimal.image,
//       });
//     }
//   }, [existingAnimal]);

//   const handleChange = (
//     e: React.ChangeEvent<
//       HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
//     >,
//   ) => {
//     const { name, value, type } = e.target;
//     const checked = (e.target as HTMLInputElement).checked;

//     if (name === "priceUSD") {
//       const usdValue = parseFloat(value) || 0;
//       setFormData((prev) => ({
//         ...prev,
//         priceUSD: value,
//         priceGEL: convertUSDtoGEL(usdValue).toString(),
//       }));
//     } else if (name === "priceGEL") {
//       const gelValue = parseFloat(value) || 0;
//       setFormData((prev) => ({
//         ...prev,
//         priceGEL: value,
//         priceUSD: convertGELtoUSD(gelValue).toString(),
//       }));
//     } else {
//       setFormData((prev) => ({
//         ...prev,
//         [name]: type === "checkbox" ? checked : value,
//       }));
//     }
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     const animalData = {
//       id: animalId || Date.now(),
//       name: formData.name,
//       categoryId: Number(formData.categoryId),
//       priceUSD: Number(formData.priceUSD),
//       priceGEL: Number(formData.priceGEL),
//       stock: Number(formData.stock),
//       description: formData.description,
//       isPopular: formData.isPopular,
//       image: formData.image,
//     };
//     if (animalId) {
//       dispatch(updateAnimal(animalData));
//     } else {
//       dispatch(addAnimal(animalData));
//     }
//     if (setActiveTab && setActiveTab2) {
//       setActiveTab("All Pets");
//       setActiveTab2("Add New Pet");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto">
//       <div className="relative rounded-2xl bg-gradient-to-br from-[#0f2418] to-[#0a1a12] border border-[#d4a055]/15 p-6 md:p-8 shadow-[0_0_50px_rgba(90,158,107,0.06)]">
//         {/* Header */}
//         <div className="flex items-center gap-3 mb-8 pb-4 border-b border-[#d4a055]/15">
//           <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-[#5a9e6b] to-[#4a8e5b] flex items-center justify-center shadow-[0_0_15px_rgba(90,158,107,0.3)]">
//             <span className="text-xl">{animalId ? "✏️" : "➕"}</span>
//           </div>
//           <div>
//             <h2 className="text-2xl font-bold text-white/90">
//               {animalId ? "Edit Pet" : "New Pet"}
//             </h2>
//             <p className="text-xs text-[#9aa39a] font-mono mt-0.5">
//               {animalId ? "UPDATE EXISTING PET" : "ADD TO COLLECTION"}
//             </p>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//           {/* Pet Name */}
//           <div className="md:col-span-2">
//             <label className="block text-xs font-mono text-[#d4a055] uppercase tracking-wider mb-2">
//               Pet Name
//             </label>
//             <div
//               className={`relative transition-all duration-300 ${isFocused === "name" ? "scale-[1.02]" : ""}`}
//             >
//               <input
//                 type="text"
//                 name="name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 onFocus={() => setIsFocused("name")}
//                 onBlur={() => setIsFocused(null)}
//                 required
//                 className="w-full px-4 py-3 bg-[#0a1a12] border border-[#d4a055]/25 rounded-xl focus:outline-none focus:border-[#d4a055] text-white/90 placeholder-[#9aa39a]/50 transition-all duration-300"
//                 placeholder="e.g., Golden Retriever"
//               />
//               <div
//                 className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#d4a055] to-[#c4a34a] rounded-full transition-transform duration-300 origin-left ${isFocused === "name" ? "scale-x-100" : "scale-x-0"}`}
//               />
//             </div>
//           </div>

//           {/* Category */}
//           <div>
//             <label className="block text-xs font-mono text-[#5a9e6b] uppercase tracking-wider mb-2">
//               Category
//             </label>
//             <div
//               className={`relative transition-all duration-300 ${isFocused === "categoryId" ? "scale-[1.02]" : ""}`}
//             >
//               <select
//                 name="categoryId"
//                 value={formData.categoryId}
//                 onChange={handleChange}
//                 onFocus={() => setIsFocused("categoryId")}
//                 onBlur={() => setIsFocused(null)}
//                 required
//                 className="w-full px-4 py-3 bg-[#0a1a12] border border-[#5a9e6b]/25 rounded-xl focus:outline-none focus:border-[#5a9e6b] text-white/90 transition-all duration-300 cursor-pointer"
//               >
//                 <option value="">Select category</option>
//                 {categories.map((cat) => (
//                   <option key={cat.id} value={cat.id} className="bg-[#0f2418]">
//                     {cat.title}
//                   </option>
//                 ))}
//               </select>
//               <div
//                 className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#5a9e6b] to-[#d4a055] rounded-full transition-transform duration-300 origin-left ${isFocused === "categoryId" ? "scale-x-100" : "scale-x-0"}`}
//               />
//             </div>
//           </div>

//           {/* Image Emoji */}
//           <div>
//             <label className="block text-xs font-mono text-[#c4a34a] uppercase tracking-wider mb-2">
//               Emoji
//             </label>
//             <div
//               className={`relative transition-all duration-300 ${isFocused === "image" ? "scale-[1.02]" : ""}`}
//             >
//               <input
//                 type="text"
//                 name="image"
//                 value={formData.image}
//                 onChange={handleChange}
//                 onFocus={() => setIsFocused("image")}
//                 onBlur={() => setIsFocused(null)}
//                 className="w-full px-4 py-3 bg-[#0a1a12] border border-[#c4a34a]/25 rounded-xl focus:outline-none focus:border-[#c4a34a] text-white/90 text-2xl transition-all duration-300"
//                 maxLength={2}
//               />
//               <div
//                 className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#c4a34a] to-[#d4a055] rounded-full transition-transform duration-300 origin-left ${isFocused === "image" ? "scale-x-100" : "scale-x-0"}`}
//               />
//             </div>
//           </div>

//           {/* USD Price */}
//           <div>
//             <label className="block text-xs font-mono text-[#c4a34a] uppercase tracking-wider mb-2">
//               Price (USD)
//             </label>
//             <div
//               className={`relative transition-all duration-300 ${isFocused === "priceUSD" ? "scale-[1.02]" : ""}`}
//             >
//               <input
//                 type="number"
//                 name="priceUSD"
//                 value={formData.priceUSD}
//                 onChange={handleChange}
//                 onFocus={() => setIsFocused("priceUSD")}
//                 onBlur={() => setIsFocused(null)}
//                 required
//                 min="0"
//                 step="0.01"
//                 className="w-full px-4 py-3 bg-[#0a1a12] border border-[#c4a34a]/25 rounded-xl focus:outline-none focus:border-[#c4a34a] text-white/90 transition-all duration-300"
//                 placeholder="0.00"
//               />
//               <div
//                 className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#c4a34a] to-[#d4a055] rounded-full transition-transform duration-300 origin-left ${isFocused === "priceUSD" ? "scale-x-100" : "scale-x-0"}`}
//               />
//             </div>
//             <p className="text-[10px] text-[#9aa39a] mt-1 font-mono">
//               1 USD = {USD_TO_GEL_RATE} GEL
//             </p>
//           </div>

//           {/* GEL Price */}
//           <div>
//             <label className="block text-xs font-mono text-[#5a9e6b] uppercase tracking-wider mb-2">
//               Price (GEL)
//             </label>
//             <div className={`relative transition-all duration-300`}>
//               <input
//                 type="number"
//                 name="priceGEL"
//                 value={formData.priceGEL}
//                 onChange={handleChange}
//                 required
//                 min="0"
//                 step="0.01"
//                 className="w-full px-4 py-3 bg-[#0a1a12]/50 border border-[#5a9e6b]/15 rounded-xl text-[#9aa39a] cursor-not-allowed"
//                 placeholder="Auto-calculated"
//                 readOnly
//               />
//             </div>
//             <p className="text-[10px] text-[#9aa39a] mt-1 font-mono">
//               Automatically converted
//             </p>
//           </div>

//           {/* Stock */}
//           <div>
//             <label className="block text-xs font-mono text-[#5a9e6b] uppercase tracking-wider mb-2">
//               Stock
//             </label>
//             <div
//               className={`relative transition-all duration-300 ${isFocused === "stock" ? "scale-[1.02]" : ""}`}
//             >
//               <input
//                 type="number"
//                 name="stock"
//                 value={formData.stock}
//                 onChange={handleChange}
//                 onFocus={() => setIsFocused("stock")}
//                 onBlur={() => setIsFocused(null)}
//                 required
//                 min="0"
//                 className="w-full px-4 py-3 bg-[#0a1a12] border border-[#5a9e6b]/25 rounded-xl focus:outline-none focus:border-[#5a9e6b] text-white/90 transition-all duration-300"
//                 placeholder="0"
//               />
//               <div
//                 className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#5a9e6b] to-[#d4a055] rounded-full transition-transform duration-300 origin-left ${isFocused === "stock" ? "scale-x-100" : "scale-x-0"}`}
//               />
//             </div>
//           </div>

//           {/* Description */}
//           <div className="md:col-span-2">
//             <label className="block text-xs font-mono text-[#d4a055] uppercase tracking-wider mb-2">
//               Description
//             </label>
//             <div
//               className={`relative transition-all duration-300 ${isFocused === "description" ? "scale-[1.02]" : ""}`}
//             >
//               <textarea
//                 name="description"
//                 value={formData.description}
//                 onChange={handleChange}
//                 onFocus={() => setIsFocused("description")}
//                 onBlur={() => setIsFocused(null)}
//                 required
//                 rows={4}
//                 className="w-full px-4 py-3 bg-[#0a1a12] border border-[#d4a055]/25 rounded-xl focus:outline-none focus:border-[#d4a055] text-white/90 placeholder-[#9aa39a]/50 transition-all duration-300 resize-none"
//                 placeholder="Describe the pet..."
//               />
//               <div
//                 className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#d4a055] via-[#c4a34a] to-[#5a9e6b] rounded-full transition-transform duration-300 origin-left ${isFocused === "description" ? "scale-x-100" : "scale-x-0"}`}
//               />
//             </div>
//           </div>

//           {/* Popular Pet Checkbox */}
//           <div className="md:col-span-2">
//             <label className="flex items-center gap-3 cursor-pointer group">
//               <div className="relative">
//                 <input
//                   type="checkbox"
//                   name="isPopular"
//                   checked={formData.isPopular}
//                   onChange={handleChange}
//                   className="w-5 h-5 rounded border-[#c4a34a]/30 bg-[#0a1a12] text-[#c4a34a] focus:ring-0 focus:ring-offset-0 cursor-pointer"
//                 />
//                 <div className="absolute inset-0 rounded bg-[#c4a34a]/0 group-hover:bg-[#c4a34a]/10 transition-all duration-300 -z-10" />
//               </div>
//               <span className="text-sm text-[#9aa39a] group-hover:text-[#c4a34a] transition-colors duration-300">
//                 ⭐ Popular Pet
//               </span>
//             </label>
//           </div>
//         </div>

//         {/* Buttons */}
//         <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-[#d4a055]/15">
//           <button
//             type="button"
//             onClick={() => {
//               if (setActiveTab && setActiveTab2) {
//                 setActiveTab("All Pets");
//                 setActiveTab2("Add New Pet");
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
//               {animalId ? "Update Pet" : "Save Pet"}
//             </span>
//             <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 bg-gradient-to-r from-[#c4a34a] to-[#5a9e6b] opacity-20" />
//           </button>
//         </div>
//       </div>
//     </form>
//   );
// };

// export default AnimalForm;















// src/admin/components/AnimalForm/AnimalForm.tsx
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../../store/slices";
import { addAnimal, updateAnimal } from "../../../store/slices/animalSlice";
import {
  convertUSDtoGEL,
  convertGELtoUSD,
  USD_TO_GEL_RATE,
} from "../../../utils/currencyConverter";

interface AnimalFormProps {
  animalId?: number;
  setActiveTab?: (tab: string) => void;
  setActiveTab2?: (tab2: string) => void;
}

const AnimalForm = ({
  animalId,
  setActiveTab,
  setActiveTab2,
}: AnimalFormProps) => {
  const dispatch = useDispatch();
  const categories = useSelector(
    (state: RootState) => state.categories.categories,
  );
  const existingAnimal = useSelector((state: RootState) =>
    animalId ? state.animals.animals.find((a) => a.id === animalId) : null,
  );
  const [isFocused, setIsFocused] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    categoryId: "",
    priceUSD: "",
    priceGEL: "",
    stock: "",
    description: "",
    isPopular: false,
    image: "",
  });

  useEffect(() => {
    if (existingAnimal) {
      setFormData({
        name: existingAnimal.name,
        categoryId: existingAnimal.categoryId.toString(),
        priceUSD: existingAnimal.priceUSD.toString(),
        priceGEL: existingAnimal.priceGEL.toString(),
        stock: existingAnimal.stock.toString(),
        description: existingAnimal.description,
        isPopular: existingAnimal.isPopular,
        image: existingAnimal.image,
      });
    }
  }, [existingAnimal]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    if (name === "priceUSD") {
      const usdValue = parseFloat(value) || 0;
      setFormData((prev) => ({
        ...prev,
        priceUSD: value,
        priceGEL: convertUSDtoGEL(usdValue).toString(),
      }));
    } else if (name === "priceGEL") {
      const gelValue = parseFloat(value) || 0;
      setFormData((prev) => ({
        ...prev,
        priceGEL: value,
        priceUSD: convertGELtoUSD(gelValue).toString(),
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const animalData = {
      id: animalId || Date.now(),
      name: formData.name,
      categoryId: Number(formData.categoryId),
      priceUSD: Number(formData.priceUSD),
      priceGEL: Number(formData.priceGEL),
      stock: Number(formData.stock),
      description: formData.description,
      isPopular: formData.isPopular,
      image: formData.image || "https://images.unsplash.com/photo-1552053831-71594a27632d?w=500&h=500&fit=crop",
    };
    if (animalId) {
      dispatch(updateAnimal(animalData));
    } else {
      dispatch(addAnimal(animalData));
    }
    if (setActiveTab && setActiveTab2) {
      setActiveTab("All Pets");
      setActiveTab2("Add New Pet");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto">
      <div className="bg-white rounded-2xl border border-amber-100 p-6 md:p-8 shadow-md">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8 pb-4 border-b border-amber-100">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 flex items-center justify-center shadow-md">
            <span className="text-xl text-white">{animalId ? "✏️" : "➕"}</span>
          </div>
          <div>
            <h2 className="text-2xl font-playfair font-light text-stone-700">
              {animalId ? "Edit Pet" : "New Pet"}
            </h2>
            <p className="text-xs text-stone-400 font-mono mt-0.5">
              {animalId ? "UPDATE EXISTING PET" : "ADD TO COLLECTION"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Pet Name */}
          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-stone-400 uppercase tracking-wider mb-2">
              Pet Name
            </label>
            <div
              className={`relative transition-all duration-300 ${isFocused === "name" ? "scale-[1.01]" : ""}`}
            >
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                onFocus={() => setIsFocused("name")}
                onBlur={() => setIsFocused(null)}
                required
                className="w-full px-4 py-2.5 border border-amber-200 rounded-xl focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-200 text-stone-700 placeholder-stone-400 transition-all duration-300 text-sm"
                placeholder="e.g., Golden Retriever"
              />
              <div
                className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-400 to-amber-500 rounded-full transition-transform duration-300 origin-left ${isFocused === "name" ? "scale-x-100" : "scale-x-0"}`}
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-xs font-medium text-stone-400 uppercase tracking-wider mb-2">
              Category
            </label>
            <div
              className={`relative transition-all duration-300 ${isFocused === "categoryId" ? "scale-[1.01]" : ""}`}
            >
              <select
                name="categoryId"
                value={formData.categoryId}
                onChange={handleChange}
                onFocus={() => setIsFocused("categoryId")}
                onBlur={() => setIsFocused(null)}
                required
                className="w-full px-4 py-2.5 border border-amber-200 rounded-xl focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-200 text-stone-700 bg-white transition-all duration-300 cursor-pointer text-sm"
              >
                <option value="">Select category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.title}
                  </option>
                ))}
              </select>
              <div
                className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-400 to-amber-500 rounded-full transition-transform duration-300 origin-left ${isFocused === "categoryId" ? "scale-x-100" : "scale-x-0"}`}
              />
            </div>
          </div>

          {/* Image URL */}
          <div>
            <label className="block text-xs font-medium text-stone-400 uppercase tracking-wider mb-2">
              Image URL
            </label>
            <div
              className={`relative transition-all duration-300 ${isFocused === "image" ? "scale-[1.01]" : ""}`}
            >
              <input
                type="text"
                name="image"
                value={formData.image}
                onChange={handleChange}
                onFocus={() => setIsFocused("image")}
                onBlur={() => setIsFocused(null)}
                className="w-full px-4 py-2.5 border border-amber-200 rounded-xl focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-200 text-stone-700 placeholder-stone-400 transition-all duration-300 text-sm"
                placeholder="https://images.unsplash.com/..."
              />
              <div
                className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-400 to-amber-500 rounded-full transition-transform duration-300 origin-left ${isFocused === "image" ? "scale-x-100" : "scale-x-0"}`}
              />
            </div>
          </div>

          {/* USD Price */}
          <div>
            <label className="block text-xs font-medium text-stone-400 uppercase tracking-wider mb-2">
              Price (USD)
            </label>
            <div
              className={`relative transition-all duration-300 ${isFocused === "priceUSD" ? "scale-[1.01]" : ""}`}
            >
              <input
                type="number"
                name="priceUSD"
                value={formData.priceUSD}
                onChange={handleChange}
                onFocus={() => setIsFocused("priceUSD")}
                onBlur={() => setIsFocused(null)}
                required
                min="0"
                step="0.01"
                className="w-full px-4 py-2.5 border border-amber-200 rounded-xl focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-200 text-stone-700 transition-all duration-300 text-sm"
                placeholder="0.00"
              />
              <div
                className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-400 to-amber-500 rounded-full transition-transform duration-300 origin-left ${isFocused === "priceUSD" ? "scale-x-100" : "scale-x-0"}`}
              />
            </div>
            <p className="text-[10px] text-stone-400 mt-1 font-mono">
              1 USD = {USD_TO_GEL_RATE} GEL
            </p>
          </div>

          {/* GEL Price */}
          <div>
            <label className="block text-xs font-medium text-stone-400 uppercase tracking-wider mb-2">
              Price (GEL)
            </label>
            <div className="relative">
              <input
                type="number"
                name="priceGEL"
                value={formData.priceGEL}
                onChange={handleChange}
                required
                min="0"
                step="0.01"
                className="w-full px-4 py-2.5 border border-amber-200 rounded-xl text-stone-500 bg-amber-50/30 cursor-not-allowed text-sm"
                placeholder="Auto-calculated"
                readOnly
              />
            </div>
            <p className="text-[10px] text-stone-400 mt-1 font-mono">
              Automatically converted from USD
            </p>
          </div>

          {/* Stock */}
          <div>
            <label className="block text-xs font-medium text-stone-400 uppercase tracking-wider mb-2">
              Stock
            </label>
            <div
              className={`relative transition-all duration-300 ${isFocused === "stock" ? "scale-[1.01]" : ""}`}
            >
              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                onFocus={() => setIsFocused("stock")}
                onBlur={() => setIsFocused(null)}
                required
                min="0"
                className="w-full px-4 py-2.5 border border-amber-200 rounded-xl focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-200 text-stone-700 transition-all duration-300 text-sm"
                placeholder="0"
              />
              <div
                className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-400 to-amber-500 rounded-full transition-transform duration-300 origin-left ${isFocused === "stock" ? "scale-x-100" : "scale-x-0"}`}
              />
            </div>
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-stone-400 uppercase tracking-wider mb-2">
              Description
            </label>
            <div
              className={`relative transition-all duration-300 ${isFocused === "description" ? "scale-[1.01]" : ""}`}
            >
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                onFocus={() => setIsFocused("description")}
                onBlur={() => setIsFocused(null)}
                required
                rows={4}
                className="w-full px-4 py-2.5 border border-amber-200 rounded-xl focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-200 text-stone-700 placeholder-stone-400 transition-all duration-300 resize-none text-sm"
                placeholder="Describe the pet..."
              />
              <div
                className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 rounded-full transition-transform duration-300 origin-left ${isFocused === "description" ? "scale-x-100" : "scale-x-0"}`}
              />
            </div>
          </div>

          {/* Popular Pet Checkbox */}
          <div className="md:col-span-2">
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className="relative">
                <input
                  type="checkbox"
                  name="isPopular"
                  checked={formData.isPopular}
                  onChange={handleChange}
                  className="w-4 h-4 rounded border-amber-300 text-amber-500 focus:ring-amber-200 focus:ring-1 cursor-pointer"
                />
              </div>
              <span className="text-sm text-stone-500 group-hover:text-amber-600 transition-colors duration-300">
                ⭐ Popular Pet
              </span>
            </label>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-amber-100">
          <button
            type="button"
            onClick={() => {
              if (setActiveTab && setActiveTab2) {
                setActiveTab("All Pets");
                setActiveTab2("Add New Pet");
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
              {animalId ? "Update Pet" : "Save Pet"}
            </span>
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 bg-gradient-to-r from-amber-400 to-amber-500 opacity-30" />
          </button>
        </div>
      </div>
    </form>
  );
};

export default AnimalForm;