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
    image: "🐕",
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
      image: formData.image,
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
      <div className="relative rounded-2xl bg-gradient-to-br from-[#0d1525] to-[#0a0f1a] border border-[#ff6b35]/20 p-6 md:p-8 shadow-[0_0_50px_rgba(255,107,53,0.1)]">
        {/* Animated Gradient Border */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#ff6b35] via-[#00d4ff] to-[#ffd700] opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10" />

        {/* Header */}
        <div className="flex items-center gap-3 mb-8 pb-4 border-b border-[#ff6b35]/20">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-[#ff6b35] to-[#ff4500] flex items-center justify-center shadow-[0_0_15px_rgba(255,107,53,0.5)]">
            <span className="text-xl">{animalId ? "✏️" : "➕"}</span>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">
              {animalId ? "Edit Pet" : "New Pet"}
            </h2>
            <p className="text-xs text-[#8892b0] font-mono mt-0.5">
              {animalId ? "UPDATE EXISTING PET" : "ADD TO COLLECTION"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Pet Name */}
          <div className="md:col-span-2">
            <label className="block text-xs font-mono text-[#ff6b35] uppercase tracking-wider mb-2">
              Pet Name
            </label>
            <div
              className={`relative transition-all duration-300 ${isFocused === "name" ? "scale-[1.02]" : ""}`}
            >
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                onFocus={() => setIsFocused("name")}
                onBlur={() => setIsFocused(null)}
                required
                className="w-full px-4 py-3 bg-[#0a0f1a] border border-[#ff6b35]/30 rounded-xl focus:outline-none focus:border-[#ff6b35] text-white placeholder-[#8892b0]/50 transition-all duration-300"
                placeholder="e.g., Golden Retriever"
              />
              <div
                className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#ff6b35] to-[#ffd700] rounded-full transition-transform duration-300 origin-left ${isFocused === "name" ? "scale-x-100" : "scale-x-0"}`}
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-xs font-mono text-[#00d4ff] uppercase tracking-wider mb-2">
              Category
            </label>
            <div
              className={`relative transition-all duration-300 ${isFocused === "categoryId" ? "scale-[1.02]" : ""}`}
            >
              <select
                name="categoryId"
                value={formData.categoryId}
                onChange={handleChange}
                onFocus={() => setIsFocused("categoryId")}
                onBlur={() => setIsFocused(null)}
                required
                className="w-full px-4 py-3 bg-[#0a0f1a] border border-[#00d4ff]/30 rounded-xl focus:outline-none focus:border-[#00d4ff] text-white transition-all duration-300 cursor-pointer"
              >
                <option value="">Select category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id} className="bg-[#0d1525]">
                    {cat.title}
                  </option>
                ))}
              </select>
              <div
                className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#00d4ff] to-[#ff6b35] rounded-full transition-transform duration-300 origin-left ${isFocused === "categoryId" ? "scale-x-100" : "scale-x-0"}`}
              />
            </div>
          </div>

          {/* Image Emoji */}
          <div>
            <label className="block text-xs font-mono text-[#ffd700] uppercase tracking-wider mb-2">
              Emoji
            </label>
            <div
              className={`relative transition-all duration-300 ${isFocused === "image" ? "scale-[1.02]" : ""}`}
            >
              <input
                type="text"
                name="image"
                value={formData.image}
                onChange={handleChange}
                onFocus={() => setIsFocused("image")}
                onBlur={() => setIsFocused(null)}
                className="w-full px-4 py-3 bg-[#0a0f1a] border border-[#ffd700]/30 rounded-xl focus:outline-none focus:border-[#ffd700] text-white text-2xl transition-all duration-300"
                maxLength={2}
              />
              <div
                className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#ffd700] to-[#ff6b35] rounded-full transition-transform duration-300 origin-left ${isFocused === "image" ? "scale-x-100" : "scale-x-0"}`}
              />
            </div>
          </div>

          {/* USD Price */}
          <div>
            <label className="block text-xs font-mono text-[#ffd700] uppercase tracking-wider mb-2">
              Price (USD)
            </label>
            <div
              className={`relative transition-all duration-300 ${isFocused === "priceUSD" ? "scale-[1.02]" : ""}`}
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
                className="w-full px-4 py-3 bg-[#0a0f1a] border border-[#ffd700]/30 rounded-xl focus:outline-none focus:border-[#ffd700] text-white transition-all duration-300"
                placeholder="0.00"
              />
              <div
                className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#ffd700] to-[#ff6b35] rounded-full transition-transform duration-300 origin-left ${isFocused === "priceUSD" ? "scale-x-100" : "scale-x-0"}`}
              />
            </div>
            <p className="text-[10px] text-[#8892b0] mt-1 font-mono">
              1 USD = {USD_TO_GEL_RATE} GEL
            </p>
          </div>

          {/* GEL Price */}
          <div>
            <label className="block text-xs font-mono text-[#00d4ff] uppercase tracking-wider mb-2">
              Price (GEL)
            </label>
            <div className={`relative transition-all duration-300`}>
              <input
                type="number"
                name="priceGEL"
                value={formData.priceGEL}
                onChange={handleChange}
                required
                min="0"
                step="0.01"
                className="w-full px-4 py-3 bg-[#0a0f1a]/50 border border-[#00d4ff]/20 rounded-xl text-[#8892b0] cursor-not-allowed"
                placeholder="Auto-calculated"
                readOnly
              />
            </div>
            <p className="text-[10px] text-[#8892b0] mt-1 font-mono">
              Automatically converted
            </p>
          </div>

          {/* Stock */}
          <div>
            <label className="block text-xs font-mono text-[#00ff88] uppercase tracking-wider mb-2">
              Stock
            </label>
            <div
              className={`relative transition-all duration-300 ${isFocused === "stock" ? "scale-[1.02]" : ""}`}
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
                className="w-full px-4 py-3 bg-[#0a0f1a] border border-[#00ff88]/30 rounded-xl focus:outline-none focus:border-[#00ff88] text-white transition-all duration-300"
                placeholder="0"
              />
              <div
                className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#00ff88] to-[#00d4ff] rounded-full transition-transform duration-300 origin-left ${isFocused === "stock" ? "scale-x-100" : "scale-x-0"}`}
              />
            </div>
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <label className="block text-xs font-mono text-[#ff6b35] uppercase tracking-wider mb-2">
              Description
            </label>
            <div
              className={`relative transition-all duration-300 ${isFocused === "description" ? "scale-[1.02]" : ""}`}
            >
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                onFocus={() => setIsFocused("description")}
                onBlur={() => setIsFocused(null)}
                required
                rows={4}
                className="w-full px-4 py-3 bg-[#0a0f1a] border border-[#ff6b35]/30 rounded-xl focus:outline-none focus:border-[#ff6b35] text-white placeholder-[#8892b0]/50 transition-all duration-300 resize-none"
                placeholder="Describe the pet..."
              />
              <div
                className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#ff6b35] via-[#ffd700] to-[#00d4ff] rounded-full transition-transform duration-300 origin-left ${isFocused === "description" ? "scale-x-100" : "scale-x-0"}`}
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
                  className="w-5 h-5 rounded border-[#ffd700]/30 bg-[#0a0f1a] text-[#ffd700] focus:ring-0 focus:ring-offset-0 cursor-pointer"
                />
                <div className="absolute inset-0 rounded bg-[#ffd700]/0 group-hover:bg-[#ffd700]/10 transition-all duration-300 -z-10" />
              </div>
              <span className="text-sm text-[#8892b0] group-hover:text-[#ffd700] transition-colors duration-300">
                ⭐ Popular Pet
              </span>
            </label>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-[#ff6b35]/20">
          <button
            type="button"
            onClick={() => {
              if (setActiveTab && setActiveTab2) {
                setActiveTab("All Pets");
                setActiveTab2("Add New Pet");
              }
            }}
            className="px-6 py-2.5 text-sm font-semibold text-[#8892b0] hover:text-white transition-all duration-300 rounded-full hover:bg-white/5"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="relative group px-8 py-2.5 text-sm font-semibold bg-gradient-to-r from-[#ff6b35] to-[#ff4500] text-white rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(255,107,53,0.5)] hover:shadow-[0_0_30px_rgba(255,107,53,0.7)] hover:scale-105 overflow-hidden"
          >
            <span className="relative z-10">
              {animalId ? "Update Pet" : "Save Pet"}
            </span>
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 bg-gradient-to-r from-[#ffd700] to-[#ff6b35] opacity-30" />
          </button>
        </div>
      </div>
    </form>
  );
};

export default AnimalForm;
