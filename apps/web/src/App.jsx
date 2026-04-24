
import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import ScrollToTop from '@/components/ScrollToTop';
import ZaloFloatingButton from '@/components/ZaloFloatingButton.jsx';
import HomePage from '@/pages/HomePage';
import PromotionsPage from '@/pages/PromotionsPage';
import AboutPage from '@/pages/AboutPage';
import ContactPage from '@/pages/ContactPage';
import GuidePage from '@/pages/GuidePage';
import PolicyPage from '@/pages/PolicyPage';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/promotions" element={<PromotionsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/guide" element={<GuidePage />} />
        <Route path="/policy" element={<PolicyPage />} />
        <Route path="*" element={
          <div className="min-h-screen flex items-center justify-center bg-background">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-foreground mb-4">404 - Không tìm thấy trang</h1>
              <p className="text-muted-foreground mb-6">Trang bạn đang tìm kiếm không tồn tại.</p>
              <a href="/" className="text-primary hover:underline">Về trang chủ</a>
            </div>
          </div>
        } />
      </Routes>
      <ZaloFloatingButton />
      <Toaster position="top-center" />
    </Router>
  );
}

export default App;
