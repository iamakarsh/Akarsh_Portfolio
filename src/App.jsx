import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import SplitEntry from './pages/SplitEntry';
import WebPortfolio from './pages/WebPortfolio';

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<SplitEntry />} />
        <Route path="/portfolio" element={<WebPortfolio />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
}
