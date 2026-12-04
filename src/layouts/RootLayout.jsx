import { Outlet, useNavigation } from "react-router";
import Navbar from "../components/shared/Navbar";
import Footer from "../components/shared/Footer";
import ScrollToTop from "../components/shared/ScrollToTop";
import LoadingSpinner from "../components/shared/LoadingSpinner";

const RootLayout = () => {
  const navigation = useNavigation();
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        {navigation.state === "loading" ? <LoadingSpinner fullScreen /> : <Outlet />}
      </main>
      <Footer />
    </div>
  );
};

export default RootLayout;
