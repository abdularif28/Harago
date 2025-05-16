import React, { useState } from "react";

function BarangList({ list, onDelete, onUpdate }) {
  const [editId, setEditId] = useState(null);
  const [editedBarang, setEditedBarang] = useState({});

  const handleEdit = (barang) => {
    setEditId(barang.id);
    setEditedBarang(barang);
  };

  const handleUpdate = () => {
    onUpdate(editedBarang);
    setEditId(null);
  };

  return (
    <ul className="barang-list">
      {list.map((barang) => (
        <li key={barang.id}>
          {editId === barang.id ? (
            <>
              <div className="form-buttons">
                <input
                  value={editedBarang.nama}
                  onChange={(e) =>
                    setEditedBarang({ ...editedBarang, nama: e.target.value })
                  }
                />
                <input
                  value={editedBarang.harga}
                  type="number"
                  onChange={(e) =>
                    setEditedBarang({ ...editedBarang, harga: e.target.value })
                  }
                />
                <select
                  value={editedBarang.kategori}
                  onChange={(e) =>
                    setEditedBarang({
                      ...editedBarang,
                      kategori: e.target.value,
                    })
                  }
                >
                  <option value="Makanan">Makanan</option>
                  <option value="Minuman">Minuman</option>
                  <option value="Rokok">Rokok</option>
                  <option value="Lainnya">Lainnya</option>
                </select>

                <button onClick={handleUpdate}>Simpan</button>
                <button onClick={() => setEditId(null)}>Batal</button>
              </div>
            </>
          ) : (
            <>
              <span>
                {barang.nama} - Rp {barang.harga} ({barang.kategori})
              </span>
              <div className="barang-actions">
                <button onClick={() => handleEdit(barang)}>Edit</button>
                <button onClick={() => onDelete(barang.id)}>Hapus</button>
              </div>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

export default BarangList;
