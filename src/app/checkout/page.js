"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function CheckoutPage() {
  const [cart, setCart] = useState([]);
  const [method, setMethod] = useState("qris");

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">💳 Pembayaran</h1>

      <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-xl font-semibold mb-4">Ringkasan Pesanan</h2>
        <ul className="mb-4">
          {cart.map((item, i) => (
            <li key={i} className="flex justify-between border-b py-2">
              <span>{item.name}</span>
              <span>Rp{item.price.toLocaleString()}</span>
            </li>
          ))}
        </ul>

        <div className="font-bold text-right mb-6">
          Total: Rp{total.toLocaleString()}
        </div>

        <h2 className="text-lg font-semibold mb-2">Pilih Metode Pembayaran:</h2>
        <select
          value={method}
          onChange={(e) => setMethod(e.target.value)}
          className="border p-2 w-full mb-4 rounded"
        >
          <option value="qris">QRIS</option>
          <option value="dana">DANA</option>
          <option value="bank">Transfer Bank</option>
        </select>

        {method === "qris" && (
          <div className="text-center">
            <Image
              src="/qris.png"
              alt="QRIS Aquarium 1989"
              width={200}
              height={200}
              className="mx-auto mb-2"
            />
            <p className="text-gray-600">Scan QRIS untuk membayar via DANA/OVO/Gopay</p>
          </div>
        )}

        {method === "dana" && (
          <div className="text-center">
            <p>Bayar melalui aplikasi DANA ke nomor:</p>
            <p className="font-bold text-lg mt-2">0812-3456-7890</p>
            <a
              href="https://link.dana.id/minta/12345"
              target="_blank"
              className="inline-block mt-3 bg-blue-600 text-white py-2 px-6 rounded-md"
            >
              Bayar via DANA
            </a>
          </div>
        )}

        {method === "bank" && (
          <div className="text-center">
            <p>Transfer ke rekening:</p>
            <p className="font-bold mt-2">BCA - 1234567890</p>
            <p>a.n. Aquarium 1989</p>
          </div>
        )}
      </div>
    </div>
  );
}
