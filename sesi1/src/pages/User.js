import React, { useState, useEffect } from "react";

function User({ data }) {

  const [search, setSearch] = useState("");
  const [history, setHistory] = useState([]);

  // ambil histori
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("searchHistoryUser")) || [];
    setHistory(saved);
  }, []);

  // simpan histori
  useEffect(() => {
    localStorage.setItem("searchHistoryUser", JSON.stringify(history));
  }, [history]);

  // hanya update input
  const handleSearch = (value) => {
    setSearch(value);
  };

  // simpan histori
  const submitSearch = () => {
    if (search.trim() !== "" && !history.includes(search)) {
      const newHistory = [search, ...history].slice(0, 5);
      setHistory(newHistory);
    }
  };

  const handleSubmitSearch = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      submitSearch();
    }
  };

  const deleteHistory = (item) => {
    setHistory(history.filter((h) => h !== item));
  };

  const clearAllHistory = () => {
    setHistory([]);
  };

  // filter data
  const filteredData = data.filter((d) =>
    d.nama.toLowerCase().includes(search.toLowerCase()) ||
    d.npm.toLowerCase().includes(search.toLowerCase()) ||
    d.jenis.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4">
      <h3>Data Peminjaman</h3>

      {/* 
      SEARCH */}
      <div className="input-group mb-2">
        <input
          type="text"
          placeholder="Cari nama / npm / jenis..."
          className="form-control"
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
          onKeyDown={handleSubmitSearch}
        />
        <button className="btn btn-primary" onClick={submitSearch}>
          🔍
        </button>
      </div>

      {/*  HISTORI */}
      {history.length > 0 && (
        <div className="mb-3">
          <div className="d-flex justify-content-between">
            <small>Histori:</small>
            <button className="btn btn-sm btn-danger" onClick={clearAllHistory}>
              Hapus Semua
            </button>
          </div>

          <div className="mt-2">
            {history.map((h, i) => (
              <span
                key={i}
                className="badge bg-secondary me-2 mb-2"
                style={{ cursor: "pointer" }}
              >
                <span onClick={() => setSearch(h)}>{h}</span>
                <span
                  onClick={() => deleteHistory(h)}
                  style={{ marginLeft: "8px", color: "red", cursor: "pointer" }}
                >
                  ✕
                </span>
              </span>
            ))}
          </div>
        </div>
      )}

      <table className="table table-striped">
        <thead>
          <tr>
            <th>No</th>
            <th>Nama</th>
            <th>NPM</th>
            <th>Jenis</th>
            <th>Tgl Pinjam</th>
            <th>Tgl Kembali</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {filteredData.length > 0 ? (
            filteredData.map((d, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{d.nama}</td>
                <td>{d.npm}</td>
                <td>{d.jenis}</td>
                <td>{d.tglPinjam}</td>
                <td>{d.tglKembali}</td>
                <td>{d.status}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="text-center">
                Data tidak ditemukan
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default User;