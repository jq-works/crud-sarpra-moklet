import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Database, PlusCircle } from "lucide-react";

export default function Navbar() {
  const location = useLocation();
  const active = (p) =>
    location.pathname === p
      ? "text-red-600 bg-red-50"
      : "text-gray-600 hover:bg-gray-50";

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 flex justify-between h-16 items-center">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center text-white font-bold">
            M
          </div>
          <span className="text-xl font-black tracking-tighter">
            SARPRAS <span className="text-red-600">MOKLET</span>
          </span>
        </Link>
        <div className="flex gap-2">
          <Link
            to="/"
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${active("/")}`}
          >
            <LayoutDashboard size={18} /> Dashboard
          </Link>
          <Link
            to="/data"
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${active("/data")}`}
          >
            <Database size={18} /> Inventaris
          </Link>
          <Link
            to="/tambah"
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${active("/tambah")}`}
          >
            <PlusCircle size={18} /> Tambah
          </Link>
        </div>
      </div>
    </nav>
  );
}
