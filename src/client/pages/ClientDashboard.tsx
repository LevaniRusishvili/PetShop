import { useSelector } from "react-redux";
import type { RootState } from "../../store/slices";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Home from "../components/Home";
import Wishlist from "../components/Wishlist";
import Cart from "../components/Cart";
import PetCard from "../components/PetCard";

const ClientDashboard = () => {
  const activePage = useSelector((state: RootState) => state.client.activePage);
  const selectedAnimalId = useSelector(
    (state: RootState) => state.animals.selectedAnimalId,
  );
  const animals = useSelector((state: RootState) => state.animals.animals);

  const selectedAnimal = animals.find((a) => a.id === selectedAnimalId) || null; // ← FIXED: convert undefined to null

  const renderPage = () => {
    switch (activePage) {
      case "Home":
        return <Home />;
      case "Wishlist":
        return <Wishlist />;
      case "Cart":
        return <Cart />;
      case "PetCard":
        return <PetCard animal={selectedAnimal} />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50/20 via-white to-orange-50/20">
      <Header />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
    </div>
  );
};

export default ClientDashboard;
