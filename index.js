export default function Home() {
  const products = [
    {
      id: 1,
      name: "Kemeja Linen Premium",
      price: "Rp149.000",
      image: "https://via.placeholder.com/300x300?text=Kemeja+Linen"
    },
    {
      id: 2,
      name: "Celana Chino Slimfit",
      price: "Rp179.000",
      image: "https://via.placeholder.com/300x300?text=Celana+Chino"
    },
    {
      id: 3,
      name: "Sepatu Kanvas Casual",
      price: "Rp199.000",
      image: "https://via.placeholder.com/300x300?text=Sepatu+Kanvas"
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow p-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">TokoKita</h1>
          <nav className="space-x-4">
            <a href="#" className="text-gray-700 hover:text-blue-600">Home</a>
            <a href="#" className="text-gray-700 hover:text-blue-600">Produk</a>
            <a href="#" className="text-gray-700 hover:text-blue-600">Kontak</a>
          </nav>
        </div>
      </header>

      {/* Daftar Produk */}
      <section className="max-w-6xl mx-auto p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-lg transition">
            <img src={product.image} alt={product.name} className="w-full h-64 object-cover" />
            <div className="p-4">
              <h2 className="text-lg font-semibold">{product.name}</h2>
              <p className="text-gray-600">{product.price}</p>
              <button className="mt-3 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                Beli Sekarang
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="text-center py-4 bg-gray-100 mt-10 text-sm text-gray-500">
        © 2025 TokoKita — Semua hak cipta dilindungi.
      </footer>
    </main>
  );
}
