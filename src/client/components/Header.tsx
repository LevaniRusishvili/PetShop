// import { useDispatch, useSelector } from "react-redux";
// import { setActivePage } from "../../store/slices/ClientSlice";
// import type { RootState } from "../../store/slices";

// const Header = () => {
//   const dispatch = useDispatch();
//   const activePage = useSelector((state: RootState) => state.client.activePage);

//   return (
//     <div className="bg-white shadow-sm">
//       <div className="max-w-7xl mx-auto px-4 py-4">
//         <div className="flex justify-between items-center">
//           <h1 className="text-2xl font-bold text-gray-800">PetShop</h1>
//           <div className="flex gap-6">
//             <button
//               onClick={() => dispatch(setActivePage("Home"))}
//               className={`px-4 py-2 rounded-lg transition-all ${
//                 activePage === "Home"
//                   ? "bg-blue-600 text-white"
//                   : "text-gray-600 hover:bg-gray-100"
//               }`}
//             >
//               Home
//             </button>
//             <button
//               onClick={() => dispatch(setActivePage("Wishlist"))}
//               className={`px-4 py-2 rounded-lg transition-all ${
//                 activePage === "Wishlist"
//                   ? "bg-blue-600 text-white"
//                   : "text-gray-600 hover:bg-gray-100"
//               }`}
//             >
//               Wishlist
//             </button>
//             <button
//               onClick={() => dispatch(setActivePage("Cart"))}
//               className={`px-4 py-2 rounded-lg transition-all ${
//                 activePage === "Cart"
//                   ? "bg-blue-600 text-white"
//                   : "text-gray-600 hover:bg-gray-100"
//               }`}
//             >
//               Cart
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Header;

import { useDispatch, useSelector } from "react-redux";
import { setActivePage } from "../../store/slices/ClientSlice";
import type { RootState } from "../../store/slices";
import { useState } from "react";

const Header = () => {
  const dispatch = useDispatch();
  const activePage = useSelector((state: RootState) => state.client.activePage);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-amber-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          <div
            onClick={() => dispatch(setActivePage("Home"))}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300">
              <span className="text-white text-sm">🐾</span>
            </div>
            <h1 className="text-xl md:text-2xl font-playfair font-semibold">
              <span className="text-stone-600">Pet</span>
              <span className="gradient-text">Haven</span>
            </h1>
          </div>

          <div className="hidden md:flex gap-8">
            {["Home", "Wishlist", "Cart"].map((page) => (
              <button
                key={page}
                onClick={() => dispatch(setActivePage(page))}
                className={`relative font-medium transition-all duration-300 pb-1 ${
                  activePage === page
                    ? "text-amber-600"
                    : "text-stone-500 hover:text-amber-500"
                }`}
              >
                {page}
                {activePage === page && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-400 to-amber-500 rounded-full" />
                )}
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-2xl text-stone-500"
          >
            {isMobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-amber-100">
            {["Home", "Wishlist", "Cart"].map((page) => (
              <button
                key={page}
                onClick={() => {
                  dispatch(setActivePage(page));
                  setIsMobileMenuOpen(false);
                }}
                className={`block w-full text-left py-3 text-base ${
                  activePage === page
                    ? "text-amber-600 font-medium"
                    : "text-stone-500"
                }`}
              >
                {page}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;