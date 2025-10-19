"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Home() {
  const products = [
    {
      id: 1,
      name: "Akuarium Mini 20x20",
      price: "Rp150.000",
      image: "/hijau.jpg.jpg",
    },
    {
      id: 2,
      name: "Akuarium Medium 40x30",
      price: "Rp300.000",
      image: "/pink.jpg.jpg",
    },
    {
      id: 3,
      name: "Akuarium Besar 60x40",
      price: "Rp550.000",
      image: "/putih.jpg.jpg",
    },
  ];

const addToCart = (product) => {
  const existing = JSON.parse(localStorage.getItem("cart")) || [];
  existing.push(product);
  localStorage.setItem("cart", JSON.stringify(existing));
  alert(`${product.name} ditambahkan ke keranjang 🛒`);
};

  return (
    <main className="min-h-screen bg-gradient-to-b from-cyan-50 to-white">
      {/* HEADER */}
      <header className="p-6 bg-cyan-700 text-white text-center shadow-md flex flex-col items-center">
        <Image
          src="/logo.jpg.jpg"
          alt="Logo Aquarium 1989"
          width={90}
          height={90}
          className="rounded-full shadow-md border-2 border-cyan-200 mb-3"
        />
        <h1 className="text-3xl font-bold">Aquarium 1989</h1>
        <p className="text-sm mt-1">Toko Akuarium & Aksesoris Ikan Hias</p>
      </header>
{/* LINK KE KERANJANG */}
<div className="text-center mt-3">
  <a
    href="/cart"
    className="inline-block bg-cyan-600 text-white py-2 px-4 rounded-md hover:bg-cyan-700 transition"
  >
    🛒 Lihat Keranjang
  </a>
</div>

      {/* PRODUK */}
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6">
        {products.map((product) => (
          <motion.div
            key={product.id}
            whileHover={{ scale: 1.05 }}
            className="bg-white p-4 rounded-2xl shadow-md text-center"
          >
            <Image
              src={product.image}
              alt={product.name}
              width={300}
              height={200}
              className="rounded-lg mx-auto"
            />
            <h3 className="mt-3 text-lg font-semibold">{product.name}</h3>
            <p className="text-cyan-700 font-bold">{product.price}</p>
            <button className="mt-2 bg-cyan-600 text-white px-4 py-2 rounded-full hover:bg-cyan-700 transition">
             <button
  onClick={() => addToCart(product)}
  className="w-full bg-cyan-600 text-white py-2 rounded-md mt-3 hover:bg-cyan-700 transition"
>
  Tambah ke Keranjang
</button>

            </button>
          </motion.div>
        ))}
      </section>
    </main>
  );
}
