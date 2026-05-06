import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Edit3, Trash2, User, Calendar, PackageSearch } from "lucide-react";

// Pisahkan base URL backend agar mudah diubah saat deploy
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Inventory() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/sarpras`);
      if (!res.ok) throw new Error("Gagal fetch data");
      const data = await res.json();
      setItems(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Jalankan fetch setiap kali komponen dimuat
  useEffect(() => {
    fetchItems();
  }, []);

  const deleteItem = async (id) => {
    if (confirm("Yakin ingin menghapus barang ini beserta gambarnya?")) {
      try {
        const res = await fetch(`${API_BASE_URL}/api/sarpras/${id}`, {
          method: "DELETE",
        });
        if (res.ok) fetchItems(); // Refresh data
      } catch (error) {
        console.error(error);
      }
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-3xl font-black text-gray-950">
          Daftar <span className="text-red-600">Inventaris</span>
        </h2>
        <Link
          to="/tambah"
          className="bg-gray-900 text-white px-6 py-3 rounded-2xl font-bold text-sm hover:bg-gray-700 transition-colors"
        >
          + Barang Baru
        </Link>
      </div>

      {loading ? (
        <div className="text-center py-20 text-gray-500 font-medium">
          Memuat data...
        </div>
      ) : items.length === 0 ? (
        <div className="bg-white border border-gray-100 rounded-3xl p-16 text-center shadow-sm flex flex-col items-center gap-4">
          <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center text-red-500">
            <PackageSearch size={32} />
          </div>
          <h3 className="text-xl font-bold text-gray-800">Inventaris Kosong</h3>
          <p className="text-gray-500 max-w-sm mb-4">
            Belum ada data barang Sarpras yang dicatat. Silakan tambah barang
            baru.
          </p>
          <Link
            to="/tambah"
            className="bg-red-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm"
          >
            Tambah Sekarang
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-[32px] overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col"
            >
              <div className="h-56 overflow-hidden relative">
                <img
                  // Pastikan URL gambar lengkap dengan Base URL Backend
                  src={
                    item.image
                      ? `${API_BASE_URL}${item.image}`
                      : "https://placehold.co/600x400?text=No+Foto"
                  }
                  alt={item.namaBarang}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div
                  className={`absolute top-4 right-4 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm ${
                    item.status === "Tersedia"
                      ? "bg-green-500 text-white"
                      : item.status === "Maintenance"
                        ? "bg-red-600 text-white"
                        : "bg-orange-500 text-white"
                  }`}
                >
                  {item.status}
                </div>
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-xl font-bold mb-4 text-gray-800 line-clamp-1">
                  {item.namaBarang}
                </h3>
                <div className="space-y-2 mb-6 flex-grow">
                  <div className="flex items-center gap-2 text-sm text-gray-600 font-medium">
                    <User size={14} className="text-gray-400" /> {item.peminjam}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Calendar size={14} className="text-gray-400" />{" "}
                    {item.tanggal}
                  </div>
                </div>
                <div className="flex gap-2.5">
                  <Link
                    to={`/edit/${item.id}`}
                    className="flex-1 flex justify-center py-3.5 bg-gray-50 rounded-2xl text-gray-600 hover:bg-red-50 hover:text-red-600 transition-all font-bold text-xs gap-2 items-center"
                  >
                    <Edit3 size={15} /> Edit
                  </Link>
                  <button
                    onClick={() => deleteItem(item.id)}
                    className="px-5 py-3.5 bg-gray-50 rounded-2xl text-gray-400 hover:bg-red-600 hover:text-white transition-all"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
