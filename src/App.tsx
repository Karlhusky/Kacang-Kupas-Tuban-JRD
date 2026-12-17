import { useState } from "react";

const NOMOR_WA = "6281323494247"; // 081323494247
const ISI_PACK = 10;

// Ubah harga di sini
const PRODUK = [
  { berat: "1 kg", ecer: 46000, grosir: 460000 },
  { berat: "500 gram", ecer: 23000, grosir: 230000 },
  { berat: "300 gram", ecer: 13200, grosir: 132000 },
  { berat: "250 gram", ecer: 11200, grosir: 112000 },
];

const rupiah = (n: number) => "Rp" + n.toLocaleString("id-ID");
const linkWA = (pesan: string) =>
  `https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(pesan)}`;
const SAPA = "Halo Kacang Kupas Tuban JRD, saya mau tanya.";

export default function App() {
  const [grosir, setGrosir] = useState(false);
  const [jumlah, setJumlah] = useState<number[]>(PRODUK.map(() => 0));

  const satuan = grosir ? "pack" : "bungkus";
  const harga = (i: number) => (grosir ? PRODUK[i].grosir : PRODUK[i].ecer);
  const total = jumlah.reduce((t, q, i) => t + q * harga(i), 0);

  const ubah = (i: number, d: number) =>
    setJumlah((j) => j.map((q, k) => (k === i ? Math.max(0, q + d) : q)));

  const gantiMode = (g: boolean) => {
    setGrosir(g);
    setJumlah(PRODUK.map(() => 0)); // satuan berbeda, pesanan diulang
  };

  const pesanan =
    "Halo, saya mau pesan:\n" +
    PRODUK.map((p, i) =>
      jumlah[i] ? `- ${p.berat}: ${jumlah[i]} ${satuan} (${rupiah(jumlah[i] * harga(i))})` : ""
    ).filter(Boolean).join("\n") +
    `\nTotal: ${rupiah(total)}\n\nNama:\nAlamat:`;

  return (
    <>
      <header className="nav wrap">
        <strong>Kacang Kupas Tuban JRD</strong>
        <a href={linkWA(SAPA)} target="_blank" rel="noreferrer">WhatsApp</a>
      </header>

      <main>
        <section className="hero wrap">
          <div>
            <h1>Kacang kupas asli Tuban</h1>
            <p>Sudah dikupas, siap digoreng atau diolah. Beli per bungkus atau grosir per pack.</p>
            <a className="btn" href="#harga">Lihat harga</a>
          </div>
          <img src="./produk-jrd.jpg" alt="Tumpukan kacang kupas Tuban asli JRD" />
        </section>

        <section id="harga" className="harga">
          <div className="wrap">
            <h2>Daftar harga</h2>
            <div className="mode" role="group" aria-label="Jenis pembelian">
              <button aria-pressed={!grosir} onClick={() => gantiMode(false)}>Eceran</button>
              <button aria-pressed={grosir} onClick={() => gantiMode(true)}>Grosir</button>
            </div>
            <p className="ket">
              {grosir ? `1 pack berisi ${ISI_PACK} bungkus.` : "Harga per bungkus."}
            </p>

            <ul>
              {PRODUK.map((p, i) => (
                <li key={p.berat}>
                  <b>{p.berat}</b>
                  <span>{rupiah(harga(i))} / {satuan}</span>
                  <div className="qty">
                    <button onClick={() => ubah(i, -1)} disabled={!jumlah[i]} aria-label={`Kurangi ${p.berat}`}>−</button>
                    <output>{jumlah[i]}</output>
                    <button onClick={() => ubah(i, 1)} aria-label={`Tambah ${p.berat}`}>+</button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="total">
              <span>Total <b>{rupiah(total)}</b></span>
              {total > 0 ? (
                <a className="btn" href={linkWA(pesanan)} target="_blank" rel="noreferrer">
                  Pesan lewat WhatsApp
                </a>
              ) : (
                <small>Tekan + untuk memilih pesanan.</small>
              )}
            </div>
            <small>Harga belum termasuk ongkos kirim.</small>
          </div>
        </section>

        <section className="kontak wrap">
          <div className="foto">
            <img src="./kemasan-hijau.jpg" alt="Bungkus kacang kupas Tuban kemasan hijau" />
            <img src="./stok-gudang.jpg" alt="Stok kacang kupas di gudang" />
          </div>
          <div>
            <h2>Mau tanya stok atau kirim ke luar kota?</h2>
            <p>Hubungi kami di WhatsApp 0813-2349-4247.</p>
            <a className="btn" href={linkWA(SAPA)} target="_blank" rel="noreferrer">Chat WhatsApp</a>
          </div>
        </section>
      </main>

      <footer className="wrap">© {new Date().getFullYear()} Kacang Kupas Tuban JRD</footer>
    </>
  );
}
