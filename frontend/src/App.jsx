import { Routes, Route } from "react-router-dom";
import HouseListPage from "./pages/HouseListPage";
import HouseDetailPage from "./pages/HouseDetailPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HouseListPage />} />
      <Route path="/houses/:id" element={<HouseDetailPage />} />
    </Routes>
  );
}
