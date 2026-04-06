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

const CategoryList = ({
  setActiveTab,
  setActiveTab2,
  onEditCategory,
}: CategoryListProps) => {
  const dispatch = useDispatch();
  const { categories, loading, error } = useSelector(
    (state: RootState) => state.categories,
  );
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

  const categoryColors = {
    1: { gradient: "from-[#ff6b35] to-[#ff4500]", icon: "🐕", glow: "#ff6b35" },
    2: { gradient: "from-[#00d4ff] to-[#0099ff]", icon: "🐱", glow: "#00d4ff" },
    3: { gradient: "from-[#ffd700] to-[#e6b800]", icon: "🐦", glow: "#ffd700" },
    4: { gradient: "from-[#00ff88] to-[#00cc66]", icon: "🐟", glow: "#00ff88" },
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-40">
        <div className="relative">
          <div className="w-16 h-16 border-3 border-[#ff6b35]/20 border-t-[#ff6b35] rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-20 text-[#ff6b35] text-sm">{error}</div>
    );
  }

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {categories.map((category) => {
          const petCount = findCategoryPet(category.id).length;
          const canDelete = petCount === 0;
          const colors =
            categoryColors[category.id as keyof typeof categoryColors] ||
            categoryColors[1];

          return (
            <div
              key={category.id}
              onMouseEnter={() => setHoveredId(category.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group"
            >
              <div className="relative rounded-2xl bg-gradient-to-br from-[#0d1525] to-[#0a0f1a] border border-[#ff6b35]/20 p-6 transition-all duration-500 hover:shadow-[0_0_30px_rgba(255,107,53,0.2)] hover:-translate-y-2">
                {/* Glowing Icon */}
                <div className="mb-4">
                  <div
                    className={`relative w-14 h-14 rounded-xl bg-gradient-to-br ${colors.gradient} flex items-center justify-center transition-all duration-300 group-hover:shadow-[0_0_20px_${colors.glow}]`}
                  >
                    <span className="text-2xl">{colors.icon}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <h3
                      className={`text-xl font-bold transition-all duration-300 ${
                        hoveredId === category.id
                          ? `text-[${colors.glow}]`
                          : "text-white"
                      }`}
                    >
                      {category.title}
                    </h3>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full transition-all duration-300 ${
                        hoveredId === category.id
                          ? `bg-[${colors.glow}]/20 text-[${colors.glow}] border border-[${colors.glow}]/30`
                          : "bg-[#ff6b35]/10 text-[#8892b0]"
                      }`}
                    >
                      {petCount} {petCount === 1 ? "pet" : "pets"}
                    </span>
                  </div>

                  <p className="text-sm text-[#8892b0] leading-relaxed line-clamp-2">
                    {category.description}
                  </p>

                  <div className="flex items-center gap-2 pt-4">
                    <button
                      onClick={() => {
                        onEditCategory(category.id);
                        setActiveTab("Edit Category");
                        setActiveTab2("Back to Categories");
                      }}
                      className={`flex-1 text-sm py-2.5 rounded-xl transition-all duration-300 ${
                        hoveredId === category.id
                          ? `bg-[${colors.glow}] text-white shadow-[0_0_15px_${colors.glow}]`
                          : "bg-[#ff6b35]/10 text-[#ff6b35] hover:bg-[#ff6b35]/20"
                      }`}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() =>
                        deleteCategoryIfNeeded(category.id, category.title)
                      }
                      disabled={!canDelete}
                      className={`flex-1 text-sm py-2.5 rounded-xl transition-all duration-300 ${
                        canDelete
                          ? "bg-red-500/10 text-red-400 hover:bg-red-500/20"
                          : "bg-[#8892b0]/10 text-[#8892b0]/50 cursor-not-allowed"
                      }`}
                    >
                      Delete
                    </button>
                  </div>
                </div>

                {/* Glowing Border on Hover */}
                <div
                  className={`absolute inset-0 rounded-2xl border-2 border-transparent transition-all duration-500 pointer-events-none ${
                    hoveredId === category.id
                      ? `border-[${colors.glow}]/50 shadow-[0_0_20px_${colors.glow}]`
                      : ""
                  }`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryList;
