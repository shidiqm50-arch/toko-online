"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function CartPage() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const removeItem = (index) => {
    const updated = cart.filter((_, i) => i !== index);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">🛒 Keranjang Belanja</h1>

      {cart.length === 0 ? (
        <p className="text-center text-gray-600">Keranjang kamu masih kosong.</p>
      ) : (
        <div className="max-w-3xl mx-auto bg-white p-4 rounded-xl shadow-md">
          {cart.map((item, i) => (
            <div key={i} className="flex justify-between items-center border-b py-3">
              <p>{item.name}</p>
              <p className="font-semibold">Rp{item.price.toLocaleString()}</p>
              <button
                onClick={() => removeItem(i)}
                className="text-red-500 hover:text-red-700"
              >
                Hapus
              </button>
            </div>
          ))}
          <div className="mt-4 text-right font-bold">
            Total: Rp{total.toLocaleString()}
          </div>

          <div className="mt-6 text-center">
            <Link
              href="/checkout"
              className="bg-cyan-600 text-white py-2 px-6 rounded-md hover:bg-cyan-700"
            >
              Lanjut ke Pembayaran
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
