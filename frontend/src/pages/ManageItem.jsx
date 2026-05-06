import { useState, useEffect, useRef } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import {
  Image as ImageIcon,
  Save,
  X,
  UploadCloud,
  ChevronLeft,
} from "lucide-react";

const API_BASE_URL = "http://localhost:5000";

export default function ManageItem() {
  const { id } = useParams(); // Ambil ID jika mode EDIT
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  // State untuk form teks
  const [form, setForm] = useState({
    namaBarang: "",
    peminjam: "",
    jumlah: 1,
    tanggal: "",
    status: "Tersedia",
  });

  // State terpisah untuk Gambar
  const [imageFile, setImageFile] = useState(null); // File fisik untuk diupload
  const [previewUrl, setPreviewUrl] = useState(""); // URL untuk preview di UI
  const [loading, setLoading] = useState(false);

  // 1. Ambil data lama jika mode EDIT
  useEffect(() => {
    if (id) {
      setLoading(true);
      fetch(`${API_BASE_URL}/api/sarpras/${id}`)
        .then((res) => {
          if (!res.ok) throw new Error("Data tidak ditemukan");
          return res.json();
        })
        .then((data) => {
          setForm({
            namaBarang: data.namaBarang || "",
            peminjam: data.peminjam || "",
            jumlah: data.jumlah || 1,
            tanggal: data.tanggal || "",
            status: data.status || "Tersedia",
          });
          // Set preview dari gambar lama di backend
          if (data.image) setPreviewUrl(`${API_BASE_URL}${data.image}`);
        })
        .catch((err) => {
          console.error(err);
          alert("Gagal memuat data. Kembali ke inventaris.");
          navigate("/data");
        })
        .finally(() => setLoading(false));
    }
  }, [id, navigate]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file); // Simpan file asli
      setPreviewUrl(URL.createObjectURL(file)); // Buat preview lokal sementara
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const method = id ? "PUT" : "POST";
    const url = id
      ? `${API_BASE_URL}/api/sarpras/${id}`
      : `${API_BASE_URL}/api/sarpras`;

    // GUNAKAN FORMDATA karena ada upload file
    const formData = new FormData();
    formData.append("namaBarang", form.namaBarang);
    formData.append("peminjam", form.peminjam);
    formData.append("jumlah", form.jumlah);
    formData.append("tanggal", form.tanggal);
    formData.append("status", form.status);

    // Hanya tambahkan 'image' jika user memilih file baru
    if (imageFile) {
      formData.append("image", imageFile);
    }

    try {
      const res = await fetch(url, { method, body: formData });
      if (res.ok) navigate("/data");
      else alert("Gagal menyimpan data.");
    } catch (error) {
      console.error(error);
      alert("Terjadi kesalahan koneksi.");
    } finally {
      setLoading(false);
    }
  };

  if (loading && id)
    return <div className="text-center py-20">Memuat data edit...</div>;

  return (
    <div className="max-w-5xl mx-auto py-10">
      <div className="mb-8">
        <Link
          to="/data"
          className="text-gray-500 hover:text-red-600 text-sm font-bold flex items-center gap-2 group transition-colors"
        >
          <ChevronLeft
            size={18}
            className="group-hover:-translate-x-1 transition-transform"
          />{" "}
          Kembali ke Inventaris
        </Link>
      </div>

      <form
        onSubmit={submit}
        className="bg-white rounded-[40px] shadow-2xl shadow-gray-200/40 border border-gray-100 overflow-hidden flex flex-col md:flex-row"
      >
        {/* Sisi Kiri: Upload Foto */}
        <div className="md:w-2/5 bg-gray-50 p-10 flex flex-col items-center border-r border-gray-100">
          <label className="text-xs font-black text-gray-400 mb-5 uppercase tracking-widest">
            Foto Barang
          </label>

          <div
            onClick={() => fileInputRef.current.click()}
            className="w-full aspect-[4/3] rounded-3xl overflow-hidden border-4 border-white shadow-lg bg-white flex items-center justify-center cursor-pointer hover:border-red-100 transition-all group relative"
          >
            {previewUrl ? (
              <>
                <img
                  src={previewUrl}
                  className="w-full h-full object-cover group-hover:brightness-75 transition-all duration-300"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="bg-white text-gray-900 px-5 py-2.5 rounded-full text-xs font-bold flex items-center gap-2 shadow-xl">
                    <UploadCloud size={16} /> {id ? "Ganti Foto" : "Pilih Foto"}
                  </span>
                </div>
              </>
            ) : (
              <div className="text-gray-300 flex flex-col items-center gap-3 group-hover:text-red-500 transition-colors">
                <UploadCloud size={48} strokeWidth={1.5} />
                <span className="text-sm font-bold">
                  Klik untuk Upload Foto
                </span>
              </div>
            )}
          </div>
          <p className="text-xs text-gray-400 mt-4 text-center leading-relaxed">
            Format: JPG, PNG. Maks 2MB. <br /> Foto akan proporsional 4:3.
          </p>

          <input
            type="file"
            accept="image/jpeg,image/png"
            ref={fileInputRef}
            className="hidden"
            onChange={handleImageChange}
          />
        </div>

        {/* Sisi Kanan: Input Data */}
        <div className="md:w-3/5 p-12">
          <h2 className="text-3xl font-black mb-10 text-gray-950">
            {id ? "Ubah" : "Tambah"}{" "}
            <span className="text-red-600">Barang Sarpras</span>
          </h2>

          <div className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Nama Barang Praktik / Inventaris
              </label>
              <input
                required
                type="text"
                placeholder="Contoh: Kamera Sony A6000"
                className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:bg-white focus:ring-2 focus:ring-red-300 focus:border-red-500 outline-none font-medium transition-all"
                value={form.namaBarang}
                onChange={(e) =>
                  setForm({ ...form, namaBarang: e.target.value })
                }
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Peminjam / Penanggung Jawab
              </label>
              <input
                required
                type="text"
                placeholder="Contoh: OSIS Sie 9 / Unit Media"
                className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:bg-white focus:ring-2 focus:ring-red-300 focus:border-red-500 outline-none font-medium transition-all"
                value={form.peminjam}
                onChange={(e) => setForm({ ...form, peminjam: e.target.value })}
              />
            </div>

            <div className="flex gap-5">
              <div className="w-1/2">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Jumlah
                </label>
                <input
                  required
                  type="number"
                  min="1"
                  className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:bg-white focus:ring-2 focus:ring-red-300 focus:border-red-500 outline-none font-medium transition-all"
                  value={form.jumlah}
                  onChange={(e) => setForm({ ...form, jumlah: e.target.value })}
                />
              </div>
              <div className="w-1/2">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Tanggal Catat
                </label>
                <input
                  required
                  type="date"
                  className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:bg-white focus:ring-2 focus:ring-red-300 focus:border-red-500 outline-none font-medium transition-all text-gray-600"
                  value={form.tanggal}
                  onChange={(e) =>
                    setForm({ ...form, tanggal: e.target.value })
                  }
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Status Ketersediaan
              </label>
              <select
                className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:bg-white focus:ring-2 focus:ring-red-300 focus:border-red-500 outline-none font-bold text-gray-800"
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
              >
                <option value="Tersedia">Tersedia ✅</option>
                <option value="Dipinjam">Dipinjam 🗓️</option>
                <option value="Maintenance">Maintenance 🛠️</option>
              </select>
            </div>
          </div>

          <div className="mt-12 flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-red-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-red-200 hover:bg-red-700 disabled:bg-gray-400 transition-all flex items-center justify-center gap-2.5 text-sm tracking-wide"
            >
              <Save size={18} />{" "}
              {loading
                ? "Menyimpan..."
                : id
                  ? "Simpan Perubahan"
                  : "Simpan Barang Baru"}
            </button>
            <button
              type="button"
              onClick={() => navigate("/data")}
              className="px-7 bg-gray-100 text-gray-500 rounded-2xl hover:bg-gray-200 hover:text-gray-700 transition-all"
            >
              <X size={20} />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
