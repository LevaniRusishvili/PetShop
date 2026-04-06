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
        <div className="relative">
          <div className="w-16 h-16 border-3 border-[#ff6b35]/20 border-t-[#ff6b35] rounded-full animate-spin" />
          <div className="absolute inset-0 w-16 h-16 border-3 border-[#00d4ff]/20 rounded-full animate-ping" />
        </div>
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
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0d1525] to-[#0a0f1a] border border-[#ff6b35]/20 transition-all duration-500 hover:shadow-[0_0_30px_rgba(255,107,53,0.3)] hover:-translate-y-2">
              {/* Glow Effect on Hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-r from-[#ff6b35]/20 via-[#00d4ff]/20 to-[#ffd700]/20 blur-xl" />
              </div>

              {/* Image Area */}
              <div className="relative aspect-square bg-gradient-to-br from-[#0a0f1a] to-[#0d1525] flex items-center justify-center overflow-hidden">
                <span
                  className={`text-7xl transition-all duration-700 ease-out ${
                    hoveredId === animal.id ? "scale-110 rotate-3" : "scale-100"
                  }`}
                >
                  {animal.image}
                </span>
                {animal.isPopular && (
                  <div className="absolute top-4 right-4">
                    <div className="relative">
                      <span className="absolute inset-0 animate-ping text-[#ffd700] text-xl">
                        ⭐
                      </span>
                      <span className="relative text-xl drop-shadow-[0_0_10px_rgba(255,215,0,0.5)]">
                        ⭐
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="relative p-5 space-y-3">
                <div className="flex items-start justify-between">
                  <h3
                    className={`text-xl font-bold transition-all duration-300 ${
                      hoveredId === animal.id ? "text-[#ff6b35]" : "text-white"
                    }`}
                  >
                    {animal.name}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  <span className="text-xs px-2.5 py-1 rounded-full bg-[#ff6b35]/10 border border-[#ff6b35]/20 text-[#ff6b35]">
                    {findCategoryTitle(animal.categoryId)}
                  </span>
                </div>

                <div className="flex items-baseline gap-3">
                  <span className="text-2xl font-bold text-[#ffd700]">
                    ${animal.priceUSD}
                  </span>
                  <span className="text-sm text-[#8892b0]">/</span>
                  <span className="text-sm text-[#00d4ff]">
                    ₾{animal.priceGEL}
                  </span>
                </div>

                <p className="text-sm text-[#8892b0] line-clamp-2 leading-relaxed">
                  {animal.description}
                </p>

                {/* Stock Indicator with Pulse */}
                <div className="flex items-center justify-between pt-3 border-t border-[#ff6b35]/10">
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
                          animal.stock > 0
                            ? "bg-emerald-400/60"
                            : "bg-red-400/60"
                        }`}
                      />
                    </div>
                    <span className="text-xs text-[#8892b0]">
                      {animal.stock > 0
                        ? `${animal.stock} in stock`
                        : "Out of stock"}
                    </span>
                  </div>
                  <span
                    className={`text-xs font-mono transition-all duration-300 ${
                      hoveredId === animal.id
                        ? "text-[#ff6b35] translate-x-1"
                        : "text-[#8892b0]"
                    }`}
                  >
                    VIEW →
                  </span>
                </div>
              </div>

              {/* Bottom Electric Line */}
              <div
                className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#ff6b35] via-[#00d4ff] to-[#ffd700] transition-transform duration-500 origin-left ${
                  hoveredId === animal.id ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnimalList;
