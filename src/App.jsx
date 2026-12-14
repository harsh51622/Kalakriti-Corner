import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ThemeProvider } from "./context/ThemeContext";
import { CartProvider } from "./context/CartContext";
import { AssistantProvider } from "./context/AssistantContext";
import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import AIAssistantDrawer from "./components/AIAssistantDrawer";
import SearchModal from "./components/SearchModal";
import VideoModal from "./components/VideoModal";

import HomePage from "./pages/HomePage";
import CollectionsPage from "./pages/CollectionsPage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import GiftPackagesPage from "./pages/GiftPackagesPage";
import AboutPage from "./pages/AboutPage";
import TeamPage from "./pages/TeamPage";
import CartPage from "./pages/CartPage";
import ContactPage from "./pages/ContactPage";
import HelpPage from "./pages/HelpPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function AppShell() {
  const location = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const [videoItem, setVideoItem] = useState(null);

  return (
    <div className="relative flex min-h-screen flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] theme-transition">
      <ScrollToTop />
      <CustomCursor />
      <Navbar onOpenSearch={() => setSearchOpen(true)} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <PageWrapper>
                  <HomePage onOpenVideo={setVideoItem} />
                </PageWrapper>
              }
            />
            <Route
              path="/collections"
              element={
                <PageWrapper>
                  <CollectionsPage />
                </PageWrapper>
              }
            />
            <Route
              path="/products"
              element={
                <PageWrapper>
                  <ProductsPage onOpenVideo={setVideoItem} />
                </PageWrapper>
              }
            />
            <Route
              path="/product/:id"
              element={
                <PageWrapper>
                  <ProductDetailsPage onOpenVideo={setVideoItem} />
                </PageWrapper>
              }
            />
            <Route
              path="/packages"
              element={
                <PageWrapper>
                  <GiftPackagesPage />
                </PageWrapper>
              }
            />
            <Route
              path="/about"
              element={
                <PageWrapper>
                  <AboutPage />
                </PageWrapper>
              }
            />
            <Route
              path="/team"
              element={
                <PageWrapper>
                  <TeamPage />
                </PageWrapper>
              }
            />
            <Route
              path="/cart"
              element={
                <PageWrapper>
                  <CartPage />
                </PageWrapper>
              }
            />
            <Route
              path="/contact"
              element={
                <PageWrapper>
                  <ContactPage />
                </PageWrapper>
              }
            />
            <Route
              path="/help"
              element={
                <PageWrapper>
                  <HelpPage />
                </PageWrapper>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />

      <CartDrawer />
      <AIAssistantDrawer />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <VideoModal videoItem={videoItem} onClose={() => setVideoItem(null)} />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <CartProvider>
          <AssistantProvider>
            <BrowserRouter>
              <AppShell />
            </BrowserRouter>
          </AssistantProvider>
        </CartProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
