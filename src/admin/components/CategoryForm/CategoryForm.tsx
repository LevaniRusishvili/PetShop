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
      <div className="relative rounded-2xl bg-gradient-to-br from-[#0d1525] to-[#0a0f1a] border border-[#00d4ff]/20 p-6 md:p-8 shadow-[0_0_50px_rgba(0,212,255,0.1)]">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8 pb-4 border-b border-[#00d4ff]/20">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-[#00d4ff] to-[#0099ff] flex items-center justify-center shadow-[0_0_15px_rgba(0,212,255,0.5)]">
            <span className="text-xl">{categoryId ? "✏️" : "📁"}</span>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">
              {categoryId ? "Edit Category" : "New Category"}
            </h2>
            <p className="text-xs text-[#8892b0] font-mono mt-0.5">
              {categoryId ? "UPDATE EXISTING CATEGORY" : "ADD TO COLLECTION"}
            </p>
          </div>
        </div>

        <div className="space-y-5">
          {/* Title */}
          <div>
            <label className="block text-xs font-mono text-[#00d4ff] uppercase tracking-wider mb-2">
              Category Title
            </label>
            <div
              className={`relative transition-all duration-300 ${isFocused === "title" ? "scale-[1.02]" : ""}`}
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
                className="w-full px-4 py-3 bg-[#0a0f1a] border border-[#00d4ff]/30 rounded-xl focus:outline-none focus:border-[#00d4ff] text-white placeholder-[#8892b0]/50 transition-all duration-300"
                placeholder="e.g., Dogs, Cats, Birds"
              />
              <div
                className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#00d4ff] to-[#ff6b35] rounded-full transition-transform duration-300 origin-left ${isFocused === "title" ? "scale-x-100" : "scale-x-0"}`}
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-mono text-[#ff6b35] uppercase tracking-wider mb-2">
              Description
            </label>
            <div
              className={`relative transition-all duration-300 ${isFocused === "description" ? "scale-[1.02]" : ""}`}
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
                className="w-full px-4 py-3 bg-[#0a0f1a] border border-[#ff6b35]/30 rounded-xl focus:outline-none focus:border-[#ff6b35] text-white placeholder-[#8892b0]/50 transition-all duration-300 resize-none"
                placeholder="Describe the category..."
              />
              <div
                className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#ff6b35] via-[#ffd700] to-[#00d4ff] rounded-full transition-transform duration-300 origin-left ${isFocused === "description" ? "scale-x-100" : "scale-x-0"}`}
              />
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-[#00d4ff]/20">
          <button
            type="button"
            onClick={() => {
              if (setActiveTab && setActiveTab2) {
                setActiveTab("All Categories");
                setActiveTab2("Add New Category");
              }
            }}
            className="px-6 py-2.5 text-sm font-semibold text-[#8892b0] hover:text-white transition-all duration-300 rounded-full hover:bg-white/5"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="relative group px-8 py-2.5 text-sm font-semibold bg-gradient-to-r from-[#00d4ff] to-[#0099ff] text-white rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(0,212,255,0.5)] hover:shadow-[0_0_30px_rgba(0,212,255,0.7)] hover:scale-105 overflow-hidden"
          >
            <span className="relative z-10">
              {categoryId ? "Update Category" : "Save Category"}
            </span>
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 bg-gradient-to-r from-[#ffd700] to-[#00d4ff] opacity-30" />
          </button>
        </div>
      </div>
    </form>
  );
};

export default CategoryForm;
