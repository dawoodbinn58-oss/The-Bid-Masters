import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { BuyPropertyPage } from './pages/BuyPropertyPage';
import { SellPropertyPage } from './pages/SellPropertyPage';
import { RentPropertyPage } from './pages/RentPropertyPage';
import { InvestmentPage } from './pages/InvestmentPage';
import { OverseasPakistanisPage } from './pages/OverseasPakistanisPage';
import { AboutUsPage } from './pages/AboutUsPage';
import { ContactUsPage } from './pages/ContactUsPage';

export function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/buy" element={<BuyPropertyPage />} />
          <Route path="/sell" element={<SellPropertyPage />} />
          <Route path="/rent" element={<RentPropertyPage />} />
          <Route path="/investment" element={<InvestmentPage />} />
          <Route path="/overseas-pakistanis" element={<OverseasPakistanisPage />} />
          <Route path="/about" element={<AboutUsPage />} />
          <Route path="/contact" element={<ContactUsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
