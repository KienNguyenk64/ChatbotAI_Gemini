import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ChatbotWidget from "./ChatbotWidget";
import ScrollToTop from "./ScrollToTop";

const Layout = () => {
  return (
    <div className="layout-wrapper">
      <Navbar />
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
      {/* The chatbot will be rendered globally on all pages */}
      <ChatbotWidget />
      <ScrollToTop />
    </div>
  );
};

export default Layout;
