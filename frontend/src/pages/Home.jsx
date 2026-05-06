import { Link } from 'react-router-dom';
import { ArrowRight, Package, ShieldCheck, Clock } from 'lucide-react';

export default function Home() {
    return (
        <div className="py-12">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h1 className="text-6xl font-black text-gray-900 leading-tight mb-6">
                    Kelola Barang <br /><span className="text-red-600">Lebih Terkendali.</span>
                </h1>
                <p className="text-lg text-gray-500 mb-10">Sistem internal SMK Telkom Malang untuk peminjaman alat praktik, elektronik, dan sarana prasarana sekolah.</p>
                <div className="flex justify-center gap-4">
                    <Link to="/data" className="bg-red-600 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-red-700 transition-all shadow-xl shadow-red-200">
                        Mulai Kelola <ArrowRight size={20} />
                    </Link>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {[
                    { icon: <Package className="text-red-600" />, title: "Inventaris Lengkap", desc: "Semua barang tercatat dengan detail gambar dan spesifikasi." },
                    { icon: <ShieldCheck className="text-red-600" />, title: "Aman & Terpantau", desc: "Penanggung jawab jelas untuk setiap barang yang dipinjam." },
                    { icon: <Clock className="text-red-600" />, title: "Real-time Status", desc: "Pantau ketersediaan barang secara langsung kapan saja." },
                ].map((f, i) => (
                    <div key={i} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                        <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center mb-6">{f.icon}</div>
                        <h3 className="text-xl font-bold mb-2">{f.title}</h3>
                        <p className="text-gray-500 leading-relaxed">{f.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}