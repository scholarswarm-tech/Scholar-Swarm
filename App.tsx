import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Nclex from './pages/Nclex';
import Resources from './pages/Resources';
import ProductDetail from './pages/ProductDetail';
import StudyPlan from './pages/StudyPlan';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="nclex" element={<Nclex />} />
        <Route path="resources" element={<Resources />} />
        <Route path="resources/:id" element={<ProductDetail />} />
        <Route path="plan" element={<StudyPlan />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
