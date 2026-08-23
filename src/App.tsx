import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ResumeProvider } from './hooks/useResume';
import Navbar from './components/Navbar/Navbar';
import Home from './pages/Home';
import Builder from './pages/Builder';
import Templates from './pages/Templates';
import GoogleAdsRouteTracker from './components/Ads/GoogleAdsRouteTracker';

export default function App() {
  return (
    <BrowserRouter>
      <ResumeProvider>
        <GoogleAdsRouteTracker />
        <div className="min-h-screen bg-bg text-primary">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/builder" element={<Builder />} />
            <Route path="/templates" element={<Templates />} />
          </Routes>
        </div>
      </ResumeProvider>
    </BrowserRouter>
  );
}
