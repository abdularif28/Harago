// App.jsx
import React, { useEffect, useState } from 'react';
import BarangForm from './components/BarangForm';
import BarangList from './components/BarangList';
import './App.css';

const SUPABASE_URL = 'https://eooeubtalpjnorsdkbjc.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVvb2V1YnRhbHBqbm9yc2RrYmpjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDY1Mzk3MTMsImV4cCI6MjA2MjExNTcxM30.q-uFah97QtzJBhjZNjTyg2Q31jBNA0f-4q4OLp5tL-E'; // Gantilah jika perlu

const headers = {
  apikey: SUPABASE_KEY,
  Authorization: `Bearer ${SUPABASE_KEY}`,
  'Content-Type': 'application/json',
};

function App() {
  const [barangList, setBarangList] = useState([]);
  const [search, setSearch] = useState('');
  const [kategoriFilter, setKategoriFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const filteredList = barangList.filter(
    (b) =>
      b.nama.toLowerCase().includes(search.toLowerCase()) &&
      (kategoriFilter === '' || b.kategori === kategoriFilter)
  );

  const totalPages = Math.ceil(filteredList.length / itemsPerPage);
  const paginatedList = filteredList.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const nextPage = () => currentPage < totalPages && setCurrentPage(currentPage + 1);
  const prevPage = () => currentPage > 1 && setCurrentPage(currentPage - 1);

  useEffect(() => setCurrentPage(1), [search, kategoriFilter]);

  useEffect(() => {
    fetch(`${SUPABASE_URL}/rest/v1/barang`, { headers })
      .then((res) => res.json())
      .then(setBarangList);
  }, []);

  const refreshBarang = () => {
    fetch(`${SUPABASE_URL}/rest/v1/barang`, { headers })
      .then((res) => res.json())
      .then(setBarangList);
  };

  const tambahBarang = (barang) => {
    fetch(`${SUPABASE_URL}/rest/v1/barang`, {
      method: 'POST',
      headers,
      body: JSON.stringify(barang),
    }).then(refreshBarang);
  };

  const hapusBarang = (id) => {
    fetch(`${SUPABASE_URL}/rest/v1/barang?id=eq.${id}`, {
      method: 'DELETE',
      headers,
    }).then(refreshBarang);
  };

  const ubahBarang = (barang) => {
    fetch(`${SUPABASE_URL}/rest/v1/barang?id=eq.${barang.id}`, {
      method: 'PATCH',
      headers,
      body: JSON.stringify(barang),
    }).then(refreshBarang);
  };

  return (
    <div className="app-container">
      <div className="content-box">
        <h1 className="title">🛒 Daftar Harga Toko Dara</h1>
        <BarangForm onSubmit={tambahBarang} />

        <div className="filter-bar">
          <input
            placeholder="Cari barang..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            value={kategoriFilter}
            onChange={(e) => setKategoriFilter(e.target.value)}
          >
            <option value="">Semua Kategori</option>
            <option value="Makanan">Makanan</option>
            <option value="Minuman">Minuman</option>
            <option value="Rokok">Rokok</option>
            <option value="Lainnya">Lainnya</option>
          </select>
        </div>

        <BarangList list={paginatedList} onDelete={hapusBarang} onUpdate={ubahBarang} />

        <div className="pagination">
          <button onClick={prevPage} disabled={currentPage === 1}>
            ⬅ Prev
          </button>
          <span>
            Halaman {currentPage} dari {totalPages}
          </span>
          <button onClick={nextPage} disabled={currentPage === totalPages}>
            Next ➡
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
