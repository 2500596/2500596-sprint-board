import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import BoardPage from "./pages/BoardPage";
import NewTaskPage from "./pages/NewTaskPage";
import "./App.css";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        {/* Main Sprint Board */}
        <Route path="/" element={<BoardPage />} />

        {/* Add New Task */}
        <Route path="/new" element={<NewTaskPage />} />

        {/* Page Not Found */}
        <Route path="*" element={<h1>404 - Page Not Found</h1>} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
