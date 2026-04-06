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
      <div className="text-center py-20 text-[#ff6b35] text-sm">
        Animal not found
      </div>
    );
  }

  return (
    <div className="w-full max-w-5xl mx-auto">
      <div
        className={`bg-gradient-to-br from-[#0d1525] to-[#0a0f1a] rounded-2xl border border-[#ff6b35]/20 overflow-hidden shadow-[0_0_50px_rgba(255,107,53,0.1)] transition-all duration-500 ${isDeleting ? "opacity-0 scale-95" : "opacity-100 scale-100"}`}
      >
        {/* Hero Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {/* Image Section */}
          <div className="bg-gradient-to-br from-[#0a0f1a] to-[#0d1525] flex items-center justify-center p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#ff6b35]/10 via-transparent to-transparent" />
            <span className="text-8xl md:text-9xl transform hover:scale-110 transition-transform duration-700">
              {animal.image}
            </span>
          </div>

          {/* Info Section */}
          <div className="p-8 md:p-10 space-y-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                {animal.name}
              </h1>
              <div className="flex items-center gap-2">
                <span className="text-xs px-3 py-1 rounded-full bg-[#ff6b35]/10 border border-[#ff6b35]/20 text-[#ff6b35]">
                  {findCategoryTitle(animal.categoryId)}
                </span>
                {animal.isPopular && (
                  <span className="text-xs flex items-center gap-1 text-[#ffd700]">
                    <span className="animate-pulse">⭐</span> Popular
                  </span>
                )}
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4 py-4">
              <div className="bg-[#0a0f1a]/50 rounded-xl p-3 border border-[#ff6b35]/10">
                <p className="text-[10px] font-mono text-[#8892b0] uppercase tracking-wider">
                  USD
                </p>
                <p className="text-2xl font-bold text-[#ffd700] mt-1">
                  ${animal.priceUSD}
                </p>
              </div>
              <div className="bg-[#0a0f1a]/50 rounded-xl p-3 border border-[#00d4ff]/10">
                <p className="text-[10px] font-mono text-[#8892b0] uppercase tracking-wider">
                  GEL
                </p>
                <p className="text-2xl font-bold text-[#00d4ff] mt-1">
                  ₾{animal.priceGEL}
                </p>
              </div>
              <div className="bg-[#0a0f1a]/50 rounded-xl p-3 border border-[#ffd700]/10">
                <p className="text-[10px] font-mono text-[#8892b0] uppercase tracking-wider">
                  Stock
                </p>
                <p className="text-2xl font-bold text-white mt-1">
                  {animal.stock}
                </p>
              </div>
            </div>

            {/* Stock Status */}
            <div className="flex items-center gap-2">
              <div
                className={`relative w-2 h-2 rounded-full ${
                  animal.stock > 5
                    ? "bg-emerald-400"
                    : animal.stock > 0
                      ? "bg-amber-400"
                      : "bg-red-400"
                }`}
              >
                <div
                  className={`absolute inset-0 rounded-full animate-ping ${
                    animal.stock > 0 ? "bg-emerald-400/60" : "bg-red-400/60"
                  }`}
                />
              </div>
              <span className="text-xs text-[#8892b0]">
                {animal.stock > 0
                  ? `${animal.stock} units available`
                  : "Currently out of stock"}
              </span>
            </div>
          </div>
        </div>

        {/* Description Section */}
        <div className="border-t border-[#ff6b35]/10 p-8 md:p-10">
          <h3 className="text-[10px] font-mono text-[#ff6b35] uppercase tracking-wider mb-3">
            About
          </h3>
          <p className="text-[#8892b0] leading-relaxed text-sm md:text-base">
            {animal.description}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="border-t border-[#ff6b35]/10 p-6 flex justify-center gap-4">
          <button
            onClick={() => {
              setActiveTab("Edit Pet");
              setActiveTab2("Back to Pets");
            }}
            className="px-8 py-2.5 text-sm font-semibold bg-gradient-to-r from-[#ff6b35] to-[#ff4500] text-white rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(255,107,53,0.5)] hover:shadow-[0_0_30px_rgba(255,107,53,0.7)] hover:scale-105"
          >
            Edit Pet
          </button>
          <button
            onClick={handleDelete}
            className="px-8 py-2.5 text-sm font-semibold border border-red-500/30 text-red-400 hover:text-red-300 hover:border-red-500 rounded-full transition-all duration-300"
          >
            Delete Pet
          </button>
        </div>
      </div>
    </div>
  );
};

export default AnimalDetail;
