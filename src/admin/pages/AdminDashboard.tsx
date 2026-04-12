// import { useEffect, useState } from "react";
// import AnimalList from "../components/AnimalList/AnimalList";
// import CategoryList from "../components/CategoryList/CategoryList";
// import { useDispatch, useSelector } from "react-redux";
// import type { RootState } from "../../store/slices";
// import AnimalDetail from "../components/AnimalDetail/AnimalDetail";
// import { setSelectedAnimal } from "../../store/slices/animalSlice";
// import AnimalForm from "../components/AnimalForm/AnimalForm";
// import CategoryForm from "../components/CategoryForm/CategoryForm";
// import { Link } from "react-router-dom";

// const AdminDashboard = () => {
//   const dispatch = useDispatch();
//   const selectedAnimalId = useSelector(
//     (state: RootState) => state.animals.selectedAnimalId,
//   );
//   const [activeTab, setActiveTab] = useState("All Pets");
//   const [activeTab2, setActiveTab2] = useState("Add New Pet");
//   const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
//     null,
//   );

//   const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

//   useEffect(() => {
//     const handleMouseMove = (e: MouseEvent) =>
//       setMousePosition({ x: e.clientX, y: e.clientY });

//     window.addEventListener("mousemove", handleMouseMove);
//     return () => {
//       window.removeEventListener("mousemove", handleMouseMove);
//     };
//   }, []);

//   const isActive = (tabName: string) => activeTab === tabName;

//   useEffect(() => {
//     if (selectedAnimalId) {
//       setActiveTab("AnimalDetails");
//       setActiveTab2("Back to Pets");
//     }
//   }, [selectedAnimalId]);

//   return (
//     <div className="relative min-h-screen overflow-x-hidden">
//       {/* Dynamic Gradient Background that moves with mouse */}
//       <div
//         className="fixed inset-0 bg-gradient-to-br from-[#0a1a12] via-[#0f2418] to-[#1a140f] transition-all duration-300"
//         style={{
//           backgroundPosition: `${mousePosition.x / 50}px ${mousePosition.y / 50}px`,
//         }}
//       />

//       {/* Floating Energy Orbs - Nature Style */}
//       <div className="fixed top-20 left-[10%] w-96 h-96 bg-[#d4a055]/15 rounded-full blur-[100px] animate-float" />
//       <div className="fixed bottom-20 right-[10%] w-80 h-80 bg-[#5a9e6b]/12 rounded-full blur-[100px] animate-float-delayed" />
//       <div className="fixed top-1/2 left-1/2 w-64 h-64 bg-[#c4a34a]/8 rounded-full blur-[80px] animate-pulse-slow" />

//       {/* Grid Pattern Overlay */}
//       <div
//         className="fixed inset-0 opacity-[0.03] pointer-events-none"
//         style={{
//           backgroundImage:
//             "radial-gradient(circle at 1px 1px, #fff 1px, transparent 1px)",
//           backgroundSize: "40px 40px",
//         }}
//       />

//       <div className="relative w-full max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-8 sm:py-12 lg:py-16">
//         <div className="flex flex-col gap-10 lg:gap-14">
//           <div className="text-center space-y-5">
//             <div className="relative inline-block mx-auto">
//               <div className="absolute inset-0 bg-[#5a9e6b] blur-2xl opacity-15 animate-pulse" />

//               <div className="relative inline-flex items-center justify-center gap-3 px-6 py-3 rounded-full bg-[#0a1a12]/80 backdrop-blur-md border border-[#d4a055]/25 shadow-[0_0_30px_rgba(90,158,107,0.08)]">
//                 <span className="text-2xl animate-bounce-gentle">🐾</span>
//                 <span className="text-[11px] font-mono text-[#d4a055] tracking-[0.25em] uppercase font-bold">
//                   Pets are our friends
//                 </span>
//               </div>
//             </div>
//             <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
//               <span className="bg-gradient-to-r from-[#c4a34a] via-[#d4a055] to-[#5a9e6b] bg-clip-text text-transparent animate-gradient">
//                 Pet Shop
//               </span>
//               <span className="text-white/80"> Admin</span>
//             </h1>
//             <p className="text-[#9aa39a] text-base sm:text-lg max-w-md mx-auto">
//               Where pets become legends
//             </p>
//             <div className="flex justify-left">
//               <Link
//                 to="/client"
//                 className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-[#d4a055]/25 text-[#d4a055] hover:bg-[#d4a055]/10 hover:border-[#d4a055]/40 transition-all duration-300 text-sm font-medium"
//               >
//                 <span>🌿</span>
//                 <span>Go To Client Page</span>
//                 <svg
//                   className="w-4 h-4 group-hover:translate-x-1 transition-transform"
//                   fill="none"
//                   viewBox="0 0 24 24"
//                   stroke="currentColor"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
//                   />
//                 </svg>
//               </Link>
//             </div>
//           </div>

//           {/* Navigation - Tabs with Nature Colors */}
//           <div className="relative">
//             <div className="flex flex-wrap justify-center gap-2 p-1.5 bg-[#0a1a12]/60 backdrop-blur-xl rounded-2xl border border-[#d4a055]/20 shadow-lg">
//               {[
//                 { id: "All Pets", icon: "🐕", label: "Pets", color: "#d4a055" },
//                 {
//                   id: "All Categories",
//                   icon: "📁",
//                   label: "Categories",
//                   color: "#5a9e6b",
//                 },
//                 {
//                   id: "Add New Pet",
//                   icon: "➕",
//                   label: "Add Pet",
//                   color: "#c4a34a",
//                 },
//                 {
//                   id: "Add New Category",
//                   icon: "🏷️",
//                   label: "Add Category",
//                   color: "#d4a055",
//                 },
//               ].map((tab) => (
//                 <button
//                   key={tab.id}
//                   onClick={() => {
//                     setActiveTab(tab.id);
//                     if (tab.id === "All Pets") {
//                       setActiveTab2("Add New Pet");
//                       dispatch(setSelectedAnimal(null));
//                       setSelectedCategoryId(null);
//                     } else if (tab.id === "All Categories") {
//                       setActiveTab2("Add New Category");
//                       dispatch(setSelectedAnimal(null));
//                       setSelectedCategoryId(null);
//                     } else if (tab.id === "Add New Pet") {
//                       dispatch(setSelectedAnimal(null));
//                       setSelectedCategoryId(null);
//                     } else if (tab.id === "Add New Category") {
//                       dispatch(setSelectedAnimal(null));
//                       setSelectedCategoryId(null);
//                     }
//                   }}
//                   className={`relative px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-500 ${
//                     isActive(tab.id)
//                       ? "text-white"
//                       : "text-[#9aa39a] hover:text-white"
//                   }`}
//                   style={{
//                     background: isActive(tab.id)
//                       ? `linear-gradient(135deg, ${tab.color}, ${tab.color === "#d4a055" ? "#b8893a" : tab.color === "#5a9e6b" ? "#4a8e5b" : "#a88a3a"})`
//                       : "transparent",
//                     boxShadow: isActive(tab.id)
//                       ? `0 0 20px ${tab.color}30`
//                       : "none",
//                   }}
//                 >
//                   <span className="flex items-center gap-2">
//                     <span className="text-base transition-transform duration-300 group-hover:scale-110">
//                       {tab.icon}
//                     </span>
//                     <span>{tab.label}</span>
//                   </span>
//                   {isActive(tab.id) && (
//                     <span className="absolute -bottom-1 left-3 right-3 h-0.5 bg-white/40 rounded-full shadow-[0_0_10px_currentColor]" />
//                   )}
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Back Button */}
//           {selectedAnimalId ||
//           activeTab === "Add New Pet" ||
//           activeTab === "Add New Category" ||
//           activeTab === "Edit Category" ||
//           activeTab === "Edit Pet" ? (
//             <div className="flex items-center animate-slideDown">
//               <button
//                 onClick={() => {
//                   if (activeTab === "Add New Pet") {
//                     setActiveTab("All Pets");
//                     setActiveTab2("Add New Pet");
//                   } else if (activeTab === "Add New Category") {
//                     setActiveTab("All Categories");
//                     setActiveTab2("Add New Category");
//                   } else if (activeTab === "Edit Category") {
//                     setActiveTab("All Categories");
//                     setActiveTab2("Add New Category");
//                     setSelectedCategoryId(null);
//                   } else if (activeTab === "Edit Pet") {
//                     setActiveTab("All Pets");
//                     setActiveTab2("Add New Pet");
//                     dispatch(setSelectedAnimal(null));
//                   } else if (selectedAnimalId) {
//                     dispatch(setSelectedAnimal(null));
//                     setActiveTab("All Pets");
//                     setActiveTab2("Add New Pet");
//                   }
//                 }}
//                 className="group flex items-center gap-2 text-sm text-[#9aa39a] hover:text-[#d4a055] transition-all duration-300"
//               >
//                 <svg
//                   className="w-4 h-4 group-hover:-translate-x-1 transition-transform"
//                   fill="none"
//                   viewBox="0 0 24 24"
//                   stroke="currentColor"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M10 19l-7-7m0 0l7-7m-7 7h18"
//                   />
//                 </svg>
//                 <span>
//                   Back to{" "}
//                   {activeTab === "Add New Pet" || activeTab === "Edit Pet"
//                     ? "Pets"
//                     : "Categories"}
//                 </span>
//               </button>
//             </div>
//           ) : (
//             (activeTab === "All Pets" || activeTab === "All Categories") && (
//               <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6 border-b border-[#d4a055]/15">
//                 <div className="flex items-center gap-4">
//                   <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#d4a055]/15 to-[#5a9e6b]/15 flex items-center justify-center">
//                     <span className="text-2xl">
//                       {activeTab === "All Pets" ? "🐕" : "📁"}
//                     </span>
//                   </div>
//                   <div>
//                     <h2 className="text-3xl font-bold text-white/90">
//                       {activeTab}
//                     </h2>
//                     <p className="text-xs text-[#9aa39a] mt-1 font-mono">
//                       {activeTab === "All Pets"
//                         ? "YOUR CURATED COLLECTION"
//                         : "EXPLORE CATEGORIES"}
//                     </p>
//                   </div>
//                 </div>
//                 <button
//                   onClick={() => {
//                     if (activeTab === "All Pets") setActiveTab("Add New Pet");
//                     else setActiveTab("Add New Category");
//                   }}
//                   className="relative group flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#5a9e6b] to-[#4a8e5b] text-white text-sm font-semibold rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(90,158,107,0.3)] hover:shadow-[0_0_30px_rgba(90,158,107,0.4)] hover:scale-105"
//                 >
//                   <svg
//                     className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     stroke="currentColor"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M12 4v16m8-8H4"
//                     />
//                   </svg>
//                   <span>{activeTab2}</span>
//                 </button>
//               </div>
//             )
//           )}

//           {/* Content */}
//           <div className="mt-4">
//             {activeTab === "All Pets" && (
//               <div className="animate-fadeIn">
//                 <AnimalList />
//               </div>
//             )}

//             {activeTab === "AnimalDetails" && selectedAnimalId && (
//               <AnimalDetail
//                 animalId={selectedAnimalId}
//                 setActiveTab={setActiveTab}
//                 setActiveTab2={setActiveTab2}
//               />
//             )}

//             {activeTab === "Edit Pet" && (
//               <div className="animate-fadeIn">
//                 <AnimalForm
//                   animalId={selectedAnimalId || undefined}
//                   setActiveTab={setActiveTab}
//                   setActiveTab2={setActiveTab2}
//                 />
//               </div>
//             )}

//             {activeTab === "All Categories" && (
//               <div className="animate-fadeIn">
//                 <CategoryList
//                   setActiveTab={setActiveTab}
//                   setActiveTab2={setActiveTab2}
//                   onEditCategory={(id) => {
//                     setSelectedCategoryId(id);
//                     setActiveTab("Edit Category");
//                     setActiveTab2("Back to Categories");
//                   }}
//                 />
//               </div>
//             )}

//             {activeTab === "Add New Pet" && (
//               <div className="animate-fadeIn">
//                 <AnimalForm
//                   setActiveTab={setActiveTab}
//                   setActiveTab2={setActiveTab2}
//                 />
//               </div>
//             )}

//             {activeTab === "Add New Category" && (
//               <div className="animate-fadeIn">
//                 <CategoryForm
//                   setActiveTab={setActiveTab}
//                   setActiveTab2={setActiveTab2}
//                 />
//               </div>
//             )}

//             {activeTab === "Edit Category" && (
//               <div className="animate-fadeIn">
//                 <CategoryForm
//                   categoryId={selectedCategoryId || undefined}
//                   setActiveTab={setActiveTab}
//                   setActiveTab2={setActiveTab2}
//                 />
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       <style>{`
//         @keyframes fadeIn {
//           from { opacity: 0; transform: translateY(30px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
//         .animate-fadeIn { animation: fadeIn 0.6s cubic-bezier(0.2, 0.9, 0.4, 1.1); }

//         @keyframes slideDown {
//           from { opacity: 0; transform: translateY(-15px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
//         .animate-slideDown { animation: slideDown 0.4s ease-out; }

//         @keyframes float {
//           0%, 100% { transform: translate(0, 0) scale(1); }
//           50% { transform: translate(20px, -20px) scale(1.1); }
//         }
//         .animate-float { animation: float 12s ease-in-out infinite; }
//         .animate-float-delayed { animation: float 15s ease-in-out infinite reverse; }

//         @keyframes pulse-slow {
//           0%, 100% { opacity: 0.1; transform: scale(1); }
//           50% { opacity: 0.2; transform: scale(1.2); }
//         }
//         .animate-pulse-slow { animation: pulse-slow 8s ease-in-out infinite; }

//         @keyframes bounce-gentle {
//           0%, 100% { transform: translateY(0); }
//           50% { transform: translateY(-5px); }
//         }
//         .animate-bounce-gentle { animation: bounce-gentle 2s ease-in-out infinite; }

//         @keyframes gradient {
//           0%, 100% { background-position: 0% 50%; }
//           50% { background-position: 100% 50%; }
//         }
//         .animate-gradient {
//           background-size: 200% auto;
//           animation: gradient 3s ease infinite;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default AdminDashboard;
















// src/admin/pages/AdminDashboard.tsx
import { useEffect, useState } from "react";
import AnimalList from "../components/AnimalList/AnimalList";
import CategoryList from "../components/CategoryList/CategoryList";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../store/slices";
import AnimalDetail from "../components/AnimalDetail/AnimalDetail";
import { setSelectedAnimal } from "../../store/slices/animalSlice";
import AnimalForm from "../components/AnimalForm/AnimalForm";
import CategoryForm from "../components/CategoryForm/CategoryForm";
import { Link } from "react-router-dom";

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const selectedAnimalId = useSelector(
    (state: RootState) => state.animals.selectedAnimalId,
  );
  const [activeTab, setActiveTab] = useState("All Pets");
  const [activeTab2, setActiveTab2] = useState("Add New Pet");
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);

  const isActive = (tabName: string) => activeTab === tabName;

  useEffect(() => {
    if (selectedAnimalId) {
      setActiveTab("AnimalDetails");
      setActiveTab2("Back to Pets");
    }
  }, [selectedAnimalId]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50/20 via-white to-orange-50/20">
      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-8 sm:py-12 lg:py-16">
        <div className="flex flex-col gap-10 lg:gap-14">
          
          {/* Header */}
          <div className="text-center space-y-5">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm shadow-sm border border-amber-100">
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center">
                <span className="text-white text-xs">🐾</span>
              </div>
              <span className="text-[10px] font-mono text-amber-600 tracking-[0.2em] uppercase font-medium">
                ADMIN STUDIO
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-playfair font-light tracking-tight text-stone-700">
              Pet Shop
              <span className="font-bold bg-gradient-to-r from-amber-600 to-stone-500 bg-clip-text text-transparent"> Admin</span>
            </h1>
            
            <p className="text-stone-400 text-sm sm:text-base max-w-md mx-auto">
              Curate your pet collection with precision and care
            </p>
            
            <div className="flex justify-center">
              <Link
                to="/client"
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-amber-600 to-amber-500 text-white text-sm font-medium transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105"
              >
                <span>🌐</span>
                <span>View Public Site</span>
              </Link>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="border-b border-amber-100">
            <div className="flex flex-wrap justify-center gap-1 sm:gap-2">
              {[
                { id: "All Pets", icon: "🐕", label: "Pets" },
                { id: "All Categories", icon: "📁", label: "Categories" },
                { id: "Add New Pet", icon: "➕", label: "Add Pet" },
                { id: "Add New Category", icon: "🏷️", label: "Add Category" }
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
                  className={`relative px-5 py-3 text-sm font-medium transition-all duration-300 ${
                    isActive(tab.id)
                      ? "text-amber-600"
                      : "text-stone-400 hover:text-stone-600"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-base">{tab.icon}</span>
                    <span>{tab.label}</span>
                  </span>
                  {isActive(tab.id) && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-400 to-amber-500 rounded-full" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Back Button or Action Header */}
          {selectedAnimalId ||
          activeTab === "Add New Pet" ||
          activeTab === "Add New Category" ||
          activeTab === "Edit Category" ||
          activeTab === "Edit Pet" ? (
            <div className="flex items-center">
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
                className="group flex items-center gap-2 text-sm text-stone-400 hover:text-amber-600 transition-all duration-300"
              >
                <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                <span>Back to {activeTab === "Add New Pet" || activeTab === "Edit Pet" ? "Pets" : "Categories"}</span>
              </button>
            </div>
          ) : (
            (activeTab === "All Pets" || activeTab === "All Categories") && (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6 border-b border-amber-100">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-100 to-amber-50 flex items-center justify-center">
                    <span className="text-xl">{activeTab === "All Pets" ? "🐕" : "📁"}</span>
                  </div>
                  <div>
                    <h2 className="text-2xl font-playfair font-light text-stone-700">{activeTab}</h2>
                    <p className="text-xs text-stone-400 mt-0.5">
                      {activeTab === "All Pets" ? "Your curated collection" : "Browse categories"}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    if (activeTab === "All Pets") setActiveTab("Add New Pet");
                    else setActiveTab("Add New Category");
                  }}
                  className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-amber-600 to-amber-500 text-white text-sm font-medium rounded-full transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  <span>{activeTab2}</span>
                </button>
              </div>
            )
          )}

          {/* Content */}
          <div className="mt-4">
            {activeTab === "All Pets" && <AnimalList />}
            {activeTab === "AnimalDetails" && selectedAnimalId && (
              <AnimalDetail animalId={selectedAnimalId} setActiveTab={setActiveTab} setActiveTab2={setActiveTab2} />
            )}
            {activeTab === "Edit Pet" && (
              <AnimalForm animalId={selectedAnimalId || undefined} setActiveTab={setActiveTab} setActiveTab2={setActiveTab2} />
            )}
            {activeTab === "All Categories" && (
              <CategoryList setActiveTab={setActiveTab} setActiveTab2={setActiveTab2} onEditCategory={(id) => {
                setSelectedCategoryId(id);
                setActiveTab("Edit Category");
                setActiveTab2("Back to Categories");
              }} />
            )}
            {activeTab === "Add New Pet" && <AnimalForm setActiveTab={setActiveTab} setActiveTab2={setActiveTab2} />}
            {activeTab === "Add New Category" && <CategoryForm setActiveTab={setActiveTab} setActiveTab2={setActiveTab2} />}
            {activeTab === "Edit Category" && <CategoryForm categoryId={selectedCategoryId || undefined} setActiveTab={setActiveTab} setActiveTab2={setActiveTab2} />}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.4s cubic-bezier(0.2, 0.9, 0.4, 1.1); }
      `}</style>
    </div>
  );
};

export default AdminDashboard;