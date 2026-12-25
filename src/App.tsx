import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { PwaManager } from './components/PwaManager';
import KidsAdventurePage from './pages/KidsAdventurePage';
import PadresPage from './pages/PadresPage';

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Routes>
          <Route path="/" element={<KidsAdventurePage />} />
          <Route path="/padres" element={<PadresPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <PwaManager />
      </AppProvider>
    </BrowserRouter>
  );
}
