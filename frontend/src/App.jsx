import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Inventory from "./pages/Inventory";
import ManageItem from "./pages/ManageItem";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#FAFAFA] font-sans text-gray-900">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/data" element={<Inventory />} />
            <Route path="/tambah" element={<ManageItem />} />
            <Route path="/edit/:id" element={<ManageItem />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
