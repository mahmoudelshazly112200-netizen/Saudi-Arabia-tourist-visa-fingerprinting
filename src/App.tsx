import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { HomePage } from './pages/Home/HomePage';
import { ApplyPage } from './pages/Apply/ApplyPage';
import { TrackPage } from './pages/Track/TrackPage';
import { AdminPage } from './pages/Admin/AdminPage';
import { FaqPage } from './pages/Faq/FaqPage';
import { ContactPage } from './pages/Contact/ContactPage';
import { ElectronicTouristVisaPage } from './pages/ElectronicTouristVisa/ElectronicTouristVisaPage';
import { UmrahVisaPage } from './pages/Umrah/UmrahVisaPage';
import {
  initializeTrackingSession,
  trackPageView,
  trackViewContent,
} from './tracking/trackingManager';

function TrackingRouteObserver() {
  const { pathname, search } = useLocation();
  const initializedRef = React.useRef(false);

  useEffect(() => {
    if (!initializedRef.current) {
      initializedRef.current = true;
      initializeTrackingSession(pathname, search);
    }

    trackPageView(pathname, search);
    trackViewContent(pathname);
  }, [pathname, search]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <TrackingRouteObserver />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/saudi-electronic-tourist-visa"
          element={<ElectronicTouristVisaPage />}
        />
        <Route path="/umrah-visa" element={<UmrahVisaPage />} />
        <Route path="/apply" element={<ApplyPage />} />
        <Route path="/track" element={<TrackPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/admin/*" element={<AdminPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

