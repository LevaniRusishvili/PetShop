import { useEffect, useState } from "react";
import AnimalList from "../components/AnimalList/AnimalList";
import CategoryList from "../components/CategoryList/CategoryList";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../store/slices";
import AnimalDetail from "../components/AnimalDetail/AnimalDetail";
import { setSelectedAnimal } from "../../store/slices/animalSlice";
import AnimalForm from "../components/AnimalForm/AnimalForm";
import CategoryForm from "../components/CategoryForm/CategoryForm";

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const selectedAnimalId = useSelector(
    (state: RootState) => state.animals.selectedAnimalId,
  );
  const [activeTab, setActiveTab] = useState("All Pets");
  const [activeTab2, setActiveTab2] = useState("Add New Pet");
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
    null,
  );

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) =>
      setMousePosition({ x: e.clientX, y: e.clientY });

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const isActive = (tabName: string) => activeTab === tabName;

  useEffect(() => {
    if (selectedAnimalId) {
      setActiveTab("AnimalDetails");
      setActiveTab2("Back to Pets");
    }
  }, [selectedAnimalId]);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Dynamic Gradient Background that moves with mouse */}
      <div
        className="fixed inset-0 bg-gradient-to-br from-[#0a0f1a] via-[#0d1525] to-[#1a0f1a] transition-all duration-300"
        style={{
          backgroundPosition: `${mousePosition.x / 50}px ${mousePosition.y / 50}px`,
        }}
      />

      {/* Floating Energy Orbs */}
      <div className="fixed top-20 left-[10%] w-96 h-96 bg-[#ff6b35]/20 rounded-full blur-[100px] animate-float" />
      <div className="fixed bottom-20 right-[10%] w-80 h-80 bg-[#00d4ff]/15 rounded-full blur-[100px] animate-float-delayed" />
      <div className="fixed top-1/2 left-1/2 w-64 h-64 bg-[#ffd700]/10 rounded-full blur-[80px] animate-pulse-slow" />

      {/* Grid Pattern Overlay */}
      <div
        className="fixed inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #fff 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative w-full max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-8 sm:py-12 lg:py-16">
        <div className="flex flex-col gap-10 lg:gap-14">
          {/* Header - Bold & Electric */}
          <div className="text-center space-y-5">
            <div className="relative inline-block mx-auto">
              <div className="absolute inset-0 bg-[#ff6b35] blur-2xl opacity-20 animate-pulse" />
              <div className="relative inline-flex items-center justify-center gap-3 px-6 py-3 rounded-full bg-[#0a0f1a]/80 backdrop-blur-md border border-[#ff6b35]/30 shadow-[0_0_30px_rgba(255,107,53,0.1)]">
                <span className="text-2xl animate-bounce-gentle">🐾</span>
                <span className="text-[11px] font-mono text-[#ff6b35] tracking-[0.25em] uppercase font-bold">
                  Studio Luxe
                </span>
              </div>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
              <span className="bg-gradient-to-r from-[#ffd700] via-[#ff6b35] to-[#00d4ff] bg-clip-text text-transparent animate-gradient">
                Pet Shop
              </span>
              <span className="text-white/90"> Admin</span>
            </h1>
            <p className="text-[#8892b0] text-base sm:text-lg max-w-md mx-auto">
              Where pets become legends
            </p>
          </div>

          {/* Navigation - Bold Tabs with Glow */}
          <div className="relative">
            <div className="flex flex-wrap justify-center gap-2 p-1.5 bg-[#0a0f1a]/60 backdrop-blur-xl rounded-2xl border border-[#ff6b35]/20 shadow-lg">
              {[
                { id: "All Pets", icon: "🐕", label: "Pets", color: "#ff6b35" },
                {
                  id: "All Categories",
                  icon: "📁",
                  label: "Categories",
                  color: "#00d4ff",
                },
                {
                  id: "Add New Pet",
                  icon: "➕",
                  label: "Add Pet",
                  color: "#ffd700",
                },
                {
                  id: "Add New Category",
                  icon: "🏷️",
                  label: "Add Category",
                  color: "#ff6b35",
                },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    if (tab.id === "All Pets") {
                      setActiveTab2("Add New Pet");
                      dispatch(setSelectedAnimal(null));
                      setSelectedCategoryId(null);
                    } else if (tab.id === "All Categories") {
                      setActiveTab2("Add New Category");
                      dispatch(setSelectedAnimal(null));
                      setSelectedCategoryId(null);
                    } else if (tab.id === "Add New Pet") {
                      dispatch(setSelectedAnimal(null));
                      setSelectedCategoryId(null);
                    } else if (tab.id === "Add New Category") {
                      dispatch(setSelectedAnimal(null));
                      setSelectedCategoryId(null);
                    }
                  }}
                  className={`relative px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-500 ${
                    isActive(tab.id)
                      ? "text-white"
                      : "text-[#8892b0] hover:text-white"
                  }`}
                  style={{
                    background: isActive(tab.id)
                      ? `linear-gradient(135deg, ${tab.color}, ${tab.color === "#ff6b35" ? "#ff4500" : tab.color === "#00d4ff" ? "#0099ff" : "#e6b800"})`
                      : "transparent",
                    boxShadow: isActive(tab.id)
                      ? `0 0 20px ${tab.color}40`
                      : "none",
                  }}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-base transition-transform duration-300 group-hover:scale-110">
                      {tab.icon}
                    </span>
                    <span>{tab.label}</span>
                  </span>
                  {isActive(tab.id) && (
                    <span className="absolute -bottom-1 left-3 right-3 h-0.5 bg-white/50 rounded-full shadow-[0_0_10px_currentColor]" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Back Button */}
          {selectedAnimalId ||
          activeTab === "Add New Pet" ||
          activeTab === "Add New Category" ||
          activeTab === "Edit Category" ||
          activeTab === "Edit Pet" ? (
            <div className="flex items-center animate-slideDown">
              <button
                onClick={() => {
                  if (activeTab === "Add New Pet") {
                    setActiveTab("All Pets");
                    setActiveTab2("Add New Pet");
                  } else if (activeTab === "Add New Category") {
                    setActiveTab("All Categories");
                    setActiveTab2("Add New Category");
                  } else if (activeTab === "Edit Category") {
                    setActiveTab("All Categories");
                    setActiveTab2("Add New Category");
                    setSelectedCategoryId(null);
                  } else if (activeTab === "Edit Pet") {
                    setActiveTab("All Pets");
                    setActiveTab2("Add New Pet");
                    dispatch(setSelectedAnimal(null));
                  } else if (selectedAnimalId) {
                    dispatch(setSelectedAnimal(null));
                    setActiveTab("All Pets");
                    setActiveTab2("Add New Pet");
                  }
                }}
                className="group flex items-center gap-2 text-sm text-[#8892b0] hover:text-[#ff6b35] transition-all duration-300"
              >
                <svg
                  className="w-4 h-4 group-hover:-translate-x-1 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  />
                </svg>
                <span>
                  Back to{" "}
                  {activeTab === "Add New Pet" || activeTab === "Edit Pet"
                    ? "Pets"
                    : "Categories"}
                </span>
              </button>
            </div>
          ) : (
            (activeTab === "All Pets" || activeTab === "All Categories") && (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6 border-b border-[#ff6b35]/20">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#ff6b35]/20 to-[#00d4ff]/20 flex items-center justify-center">
                    <span className="text-2xl">
                      {activeTab === "All Pets" ? "🐕" : "📁"}
                    </span>
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-white">
                      {activeTab}
                    </h2>
                    <p className="text-xs text-[#8892b0] mt-1 font-mono">
                      {activeTab === "All Pets"
                        ? "YOUR CURATED COLLECTION"
                        : "EXPLORE CATEGORIES"}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    if (activeTab === "All Pets") setActiveTab("Add New Pet");
                    else setActiveTab("Add New Category");
                  }}
                  className="relative group flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#ff6b35] to-[#ff4500] text-white text-sm font-semibold rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(255,107,53,0.5)] hover:shadow-[0_0_30px_rgba(255,107,53,0.7)] hover:scale-105"
                >
                  <svg
                    className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                  <span>{activeTab2}</span>
                </button>
              </div>
            )
          )}

          {/* Content */}
          <div className="mt-4">
            {activeTab === "All Pets" && (
              <div className="animate-fadeIn">
                <AnimalList />
              </div>
            )}

            {activeTab === "AnimalDetails" && selectedAnimalId && (
              <AnimalDetail
                animalId={selectedAnimalId}
                setActiveTab={setActiveTab}
                setActiveTab2={setActiveTab2}
              />
            )}

            {activeTab === "Edit Pet" && (
              <div className="animate-fadeIn">
                <AnimalForm
                  animalId={selectedAnimalId || undefined}
                  setActiveTab={setActiveTab}
                  setActiveTab2={setActiveTab2}
                />
              </div>
            )}

            {activeTab === "All Categories" && (
              <div className="animate-fadeIn">
                <CategoryList
                  setActiveTab={setActiveTab}
                  setActiveTab2={setActiveTab2}
                  onEditCategory={(id) => {
                    setSelectedCategoryId(id);
                    setActiveTab("Edit Category");
                    setActiveTab2("Back to Categories");
                  }}
                />
              </div>
            )}

            {activeTab === "Add New Pet" && (
              <div className="animate-fadeIn">
                <AnimalForm
                  setActiveTab={setActiveTab}
                  setActiveTab2={setActiveTab2}
                />
              </div>
            )}

            {activeTab === "Add New Category" && (
              <div className="animate-fadeIn">
                <CategoryForm
                  setActiveTab={setActiveTab}
                  setActiveTab2={setActiveTab2}
                />
              </div>
            )}

            {activeTab === "Edit Category" && (
              <div className="animate-fadeIn">
                <CategoryForm
                  categoryId={selectedCategoryId || undefined}
                  setActiveTab={setActiveTab}
                  setActiveTab2={setActiveTab2}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.6s cubic-bezier(0.2, 0.9, 0.4, 1.1); }
        
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-15px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slideDown { animation: slideDown 0.4s ease-out; }
        
        @keyframes float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(20px, -20px) scale(1.1); }
        }
        .animate-float { animation: float 12s ease-in-out infinite; }
        .animate-float-delayed { animation: float 15s ease-in-out infinite reverse; }
        
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.1; transform: scale(1); }
          50% { opacity: 0.2; transform: scale(1.2); }
        }
        .animate-pulse-slow { animation: pulse-slow 8s ease-in-out infinite; }
        
        @keyframes bounce-gentle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .animate-bounce-gentle { animation: bounce-gentle 2s ease-in-out infinite; }
        
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          background-size: 200% auto;
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </div>
  );
};

export default AdminDashboard;
