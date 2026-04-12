// import { useDispatch } from "react-redux";
// import { setActivePage } from "../../store/slices/ClientSlice";

// const Footer = () => {
//   const dispatch = useDispatch();

//   return (
//     <footer className="bg-gray-800 text-white mt-12">
//       <div className="max-w-7xl mx-auto px-4 py-8">
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           <div>
//             <h3 className="text-lg font-bold mb-3">About PetShop</h3>
//             <p className="text-gray-400 text-sm">
//               We're dedicated to connecting loving homes with wonderful pets.
//               Our mission is to ensure every pet finds a caring family.
//             </p>
//           </div>
//           <div>
//             <h3 className="text-lg font-bold mb-3">Quick Links</h3>
//             <div className="flex flex-col gap-2">
//               <button
//                 onClick={() => dispatch(setActivePage("Home"))}
//                 className="text-gray-400 hover:text-white text-left transition-colors"
//               >
//                 Home
//               </button>
//               <button
//                 onClick={() => dispatch(setActivePage("Wishlist"))}
//                 className="text-gray-400 hover:text-white text-left transition-colors"
//               >
//                 Wishlist
//               </button>
//               <button
//                 onClick={() => dispatch(setActivePage("Cart"))}
//                 className="text-gray-400 hover:text-white text-left transition-colors"
//               >
//                 Cart
//               </button>
//             </div>
//           </div>
//           <div>
//             <h3 className="text-lg font-bold mb-3">Contact Us</h3>
//             <p className="text-gray-400 text-sm">Email: info@petshop.com</p>
//             <p className="text-gray-400 text-sm">Phone: (123) 456-7890</p>
//             <p className="text-gray-400 text-sm">
//               Address: 123 Pet Street, Animalville
//             </p>
//           </div>
//         </div>
//         <div className="border-t border-gray-700 mt-6 pt-4 text-center text-gray-400 text-sm">
//           <p>© 2025 PetShop. All rights reserved.</p>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;

import { useDispatch } from "react-redux";
import { setActivePage } from "../../store/slices/ClientSlice";

const Footer = () => {
  const dispatch = useDispatch();

  return (
    <footer className="bg-stone-800 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center">
                <span className="text-white text-sm">🐾</span>
              </div>
              <h3 className="text-lg font-playfair font-semibold">PetHaven</h3>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed">
              Connecting loving homes with wonderful pets since 2024.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-amber-400 mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => dispatch(setActivePage("Home"))}
                className="text-stone-400 hover:text-amber-400 text-left text-sm transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => dispatch(setActivePage("Wishlist"))}
                className="text-stone-400 hover:text-amber-400 text-left text-sm transition-colors"
              >
                Wishlist
              </button>
              <button
                onClick={() => dispatch(setActivePage("Cart"))}
                className="text-stone-400 hover:text-amber-400 text-left text-sm transition-colors"
              >
                Cart
              </button>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-amber-400 mb-4">Contact</h4>
            <p className="text-stone-400 text-sm">info@pethaven.com</p>
            <p className="text-stone-400 text-sm mt-1">(123) 456-7890</p>
            <p className="text-stone-400 text-sm mt-1">
              123 Pet Street, Animalville
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-amber-400 mb-4">Follow Us</h4>
            <div className="flex gap-3 text-2xl">
              <span className="cursor-pointer hover:text-amber-400 transition-colors">
                📘
              </span>
              <span className="cursor-pointer hover:text-amber-400 transition-colors">
                📷
              </span>
              <span className="cursor-pointer hover:text-amber-400 transition-colors">
                🐦
              </span>
            </div>
          </div>
        </div>

        <div className="border-t border-stone-700 mt-8 pt-6 text-center">
          <p className="text-stone-500 text-xs">
            © 2025 PetHaven. All rights reserved. Made with ❤️ for pets
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;