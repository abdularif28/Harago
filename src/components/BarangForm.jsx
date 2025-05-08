import React, { useState } from 'react';

function BarangForm({ onSubmit }) {
  const [nama, setNama] = useState('');
  const [harga, setHarga] = useState('');
  const [kategori, setKategori] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nama || !harga || !kategori) return;

    onSubmit({ nama, harga: parseFloat(harga), kategori });

    setNama('');
    setHarga('');
    setKategori('');
  };

  return (
    <form className="form-barang" onSubmit={handleSubmit}>
      <input value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Nama barang" />
      <input
        type="number"
        value={harga}
        onChange={(e) => setHarga(e.target.value)}
        placeholder="Harga"
      />
      <select value={kategori} onChange={(e) => setKategori(e.target.value)}>
        <option value="">Pilih Kategori</option>
        <option value="Makanan">Makanan</option>
        <option value="Minuman">Minuman</option>
        <option value="Rokok">Rokok</option>
        <option value="Lainnya">Lainnya</option>
      </select>
      <button type="submit">Tambah</button>
    </form>
  );
}

export default BarangForm;
