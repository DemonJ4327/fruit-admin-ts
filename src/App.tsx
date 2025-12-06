import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { FruitProvider } from "./models/FruitModel";

import HomePage from "./pages/HomePage";
import FruitsPage from "./pages/FruitsPage";

export default function App() {
  return (
    <FruitProvider>
      <BrowserRouter>
        {/* 简易导航菜单 */}
        <nav style={{ padding: 12, background: "#eee" }}>
          <Link to="/" style={{ marginRight: 10 }}>首页</Link>
          <Link to="/fruits">水果管理</Link>
        </nav>

        {/* 路由配置 */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/fruits" element={<FruitsPage />} />
        </Routes>
      </BrowserRouter>
    </FruitProvider>
  );
}