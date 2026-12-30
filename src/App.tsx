import { lazy, Suspense } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Layout } from './components/Layout';

const Dashboard = lazy(() => import('./pages/Dashboard').then((m) => ({ default: m.Dashboard })));
const ServiceCatalog = lazy(() => import('./pages/ServiceCatalog').then((m) => ({ default: m.ServiceCatalog })));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail').then((m) => ({ default: m.ServiceDetail })));
const Infrastructure = lazy(() => import('./pages/Infrastructure').then((m) => ({ default: m.Infrastructure })));
const Helpdesk = lazy(() => import('./pages/Helpdesk').then((m) => ({ default: m.Helpdesk })));
const SlaPage = lazy(() => import('./pages/SlaPage').then((m) => ({ default: m.SlaPage })));
const SecurityContinuity = lazy(() => import('./pages/SecurityContinuity').then((m) => ({ default: m.SecurityContinuity })));
const AboutLaboratory = lazy(() => import('./pages/AboutLaboratory').then((m) => ({ default: m.AboutLaboratory })));
const SubmissionGuide = lazy(() => import('./pages/SubmissionGuide').then((m) => ({ default: m.SubmissionGuide })));
const FaqPage = lazy(() => import('./pages/FaqPage').then((m) => ({ default: m.FaqPage })));
const TrackSubmissionPage = lazy(() => import('./pages/TrackSubmissionPage').then((m) => ({ default: m.TrackSubmissionPage })));
const RequestServicePage = lazy(() => import('./pages/RequestServicePage').then((m) => ({ default: m.RequestServicePage })));
const LoginPage = lazy(() => import('./pages/LoginPage').then((m) => ({ default: m.LoginPage })));
const OperationsPage = lazy(() => import('./pages/OperationsPage').then((m) => ({ default: m.OperationsPage })));

const RouteFallback = () => (
  <div className="py-16 text-center text-sm text-slate-500">Memuat halaman...</div>
);

export function App() {
  return (
    <AuthProvider>
      <HashRouter>
        <Layout>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/services" element={<ServiceCatalog />} />
              <Route path="/services/:serviceId" element={<ServiceDetail />} />
              <Route path="/panduan" element={<SubmissionGuide />} />
              <Route path="/sla" element={<SlaPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/lacak" element={<TrackSubmissionPage />} />
              <Route path="/ajukan" element={<RequestServicePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/infrastructure" element={<Infrastructure />} />
              <Route path="/helpdesk" element={<Helpdesk />} />
              <Route path="/security" element={<SecurityContinuity />} />
              <Route path="/operasional" element={<OperationsPage />} />
              <Route path="/sla-security" element={<Navigate to="/sla" replace />} />
              <Route path="/about" element={<AboutLaboratory />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </Layout>
      </HashRouter>
    </AuthProvider>
  );
}

export default App;
