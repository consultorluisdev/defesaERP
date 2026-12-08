import { lazy, Suspense } from 'react';
import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import Login from './pages/Login';
import Register from './pages/Register';
import { PrivateRoute } from './routes/PrivateRoute';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const AbrigosPage = lazy(() => import('./pages/Abrigos/AbrigosPage'));
const RiscosPage = lazy(() => import('./pages/Riscos/RiscosPage'));
const ViaturasPage = lazy(() => import('./pages/Viaturas/ViaturasPage'));
const AlertasPage = lazy(() =>
  import('./pages/AlertasPage').then((module) => ({ default: module.AlertasPage })),
);
const AnalisesPage = lazy(() =>
  import('./pages/Analises/AnalisesPage').then((module) => ({ default: module.AnalisesPage })),
);
const ConfiguracoesPage = lazy(() =>
  import('./pages/Configuracoes/ConfiguracoesPage').then((module) => ({
    default: module.ConfiguracoesPage,
  })),
);
const SiteAdminPage = lazy(() =>
  import('./pages/SiteAdmin/SiteAdminPage').then((module) => ({
    default: module.SiteAdminPage,
  })),
);
const AppAdminPage = lazy(() =>
  import('./pages/AppAdmin/AppAdminPage').then((module) => ({
    default: module.AppAdminPage,
  })),
);
const EquipePage = lazy(() =>
  import('./pages/EquipesPage').then((module) => ({ default: module.EquipePage })),
);
const IAPredictPage = lazy(() =>
  import('./pages/IAPredict/IAPredictPage').then((module) => ({ default: module.IAPredictPage })),
);
const OcorrenciaPage = lazy(() =>
  import('./pages/OcorrenciaPage').then((module) => ({ default: module.OcorrenciaPage })),
);
const PerfisPage = lazy(() =>
  import('./pages/Perfis/PerfisPage').then((module) => ({ default: module.PerfisPage })),
);
const RadarPage = lazy(() => import('./pages/Radar/RadarPage'));
const RelatoriosPage = lazy(() =>
  import('./pages/Relatorios/RelatoriosPage').then((module) => ({
    default: module.RelatoriosPage,
  })),
);
const VistoriaPage = lazy(() => import('./pages/Vistorias/VistoriaPage'));
const SolicitacaoPage = lazy(() => import('./pages/SolicitacaoPage'));

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <Suspense fallback={<div className="p-6 text-sm text-gray-500">Carregando página...</div>}>
            <Routes>
              <Route path="/" element={<Navigate to="/login" replace />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route
                element={
                  <PrivateRoute>
                    <Layout />
                  </PrivateRoute>
                }
              >
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/ocorrencias" element={<OcorrenciaPage />} />
                <Route path="/alertas" element={<AlertasPage />} />
                <Route path="/solicitacoes" element={<SolicitacaoPage />} />
                <Route path="/radar" element={<RadarPage />} />
                <Route path="/riscos" element={<RiscosPage />} />
                <Route path="/equipes" element={<EquipePage />} />
                <Route path="/abrigo" element={<AbrigosPage />} />
                <Route path="/viaturas" element={<ViaturasPage />} />
                <Route path="/relatorios" element={<RelatoriosPage />} />
                <Route path="/analises" element={<AnalisesPage />} />
                <Route path="/ia-predict" element={<IAPredictPage />} />
                <Route path="/ia-predict-ia" element={<Navigate to="/ia-predict" replace />} />
                <Route path="/perfis" element={<PerfisPage />} />
                <Route path="/configuracoes" element={<ConfiguracoesPage />} />
                <Route path="/site-admin" element={<SiteAdminPage />} />
                <Route path="/app-admin" element={<AppAdminPage />} />
                <Route path="/vistorias" element={<VistoriaPage />} />
              </Route>
              <Route
                path="*"
                element={
                  <h1 className="p-8 text-center text-gray-500">404 - Página não encontrada</h1>
                }
              />
            </Routes>
          </Suspense>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
