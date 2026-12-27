import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { PreferencesProvider } from './context/PreferencesContext';
import DemoBar from './components/DemoBar';
import ScrollToTop from './components/ScrollToTop';
import ShowcasePage from './pages/ShowcasePage';
import CafePage from './pages/CafePage';
import GymPage from './pages/GymPage';
import InstitutePage from './pages/InstitutePage';
import ClinicPage from './pages/ClinicPage';
import InteriorsPage from './pages/InteriorsPage';
import StorePage from './pages/StorePage';
import MartPage from './pages/MartPage';
import StudioPage from './pages/StudioPage';
import AutoPage from './pages/AutoPage';

export default function App() {
  return (
    <PreferencesProvider>
      <BrowserRouter>
        <ScrollToTop />
        <DemoBar />
        <Routes>
          <Route path="/" element={<ShowcasePage />} />
          <Route path="/cafe" element={<CafePage />} />
          <Route path="/gym" element={<GymPage />} />
          <Route path="/institute" element={<InstitutePage />} />
          <Route path="/clinic" element={<ClinicPage />} />
          <Route path="/interiors" element={<InteriorsPage />} />
          <Route path="/store" element={<StorePage />} />
          <Route path="/mart" element={<MartPage />} />
          <Route path="/studio" element={<StudioPage />} />
          <Route path="/auto" element={<AutoPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </PreferencesProvider>
  );
}
