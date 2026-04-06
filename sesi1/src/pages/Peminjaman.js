import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";

function Peminjaman({ data, setData, sidebarOpen }) {

  const [form, setForm] = useState({
    nama: "",
    npm: "",
    jenis: "",
    tglPinjam: "",
    tglKembali: "",
    foto: "",
    status: "dipinjam"
  });

  const [search, setSearch] = useState("");
  const [history, setHistory] = useState([]);

  // ambil histori
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("searchHistory")) || [];
    setHistory(saved);
  }, []);

  // simpan histori
  useEffect(() => {
    localStorage.setItem("searchHistory", JSON.stringify(history));
  }, [history]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // hanya update input (TIDAK simpan histori)
  const handleSearch = (value) => {
    setSearch(value);
  };

  //  simpan histori (ENTER / tombol)
  const submitSearch = () => {
    if (search.trim() !== "" && !history.includes(search)) {
      const newHistory = [search, ...history].slice(0, 5); // max 5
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

  const handleSubmit = (e) => {
    e.preventDefault();

    setData([...data, form]);

    Swal.fire({
      title: "Berhasil!",
      text: "Data peminjaman ditambahkan",
      icon: "success"
    });

    setForm({
      nama: "",
      npm: "",
      jenis: "",
      tglPinjam: "",
      tglKembali: "",
      foto: "",
      status: "dipinjam"
    });
  };

  const hapusData = (index) => {
    Swal.fire({
      title: "Yakin?",
      text: "Data akan dihapus!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Ya, hapus!",
      cancelButtonText: "Batal"
    }).then((result) => {
      if (result.isConfirmed) {
        const newData = [...data];
        newData.splice(index, 1);
        setData(newData);

        Swal.fire("Terhapus!", "Data berhasil dihapus.", "success");
      }
    });
  };

  const ubahStatus = (index) => {
    const newData = [...data];
    newData[index].status = "dikembalikan";
    setData(newData);

    Swal.fire("Berhasil!", "Status diubah jadi dikembalikan", "success");
  };

  // filter data
  const filteredData = data.filter((d) =>
    d.nama.toLowerCase().includes(search.toLowerCase()) ||
    d.npm.toLowerCase().includes(search.toLowerCase()) ||
    d.jenis.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      className="p-4"
      style={{
        marginLeft: sidebarOpen ? "200px" : "0",
        transition: "0.3s"
      }}
    >
      <h3>Form Peminjaman Buku</h3>

      <form onSubmit={handleSubmit} className="mb-4">
        <input name="nama" placeholder="Nama" onChange={handleChange} className="form-control mb-2" />
        <input name="npm" placeholder="NPM" onChange={handleChange} className="form-control mb-2" />

        <select name="jenis" onChange={handleChange} className="form-control mb-2">
          <option>Pilih</option>
          <option>Komik</option>
          <option>Novel</option>
          <option>Pelajaran</option>
        </select>

        <input type="date" name="tglPinjam" onChange={handleChange} className="form-control mb-2" />
        <input type="date" name="tglKembali" onChange={handleChange} className="form-control mb-2" />
        <input type="file" className="form-control mb-2" />

        <button className="btn btn-primary w-100">Tambah Data</button>
      </form>

      <h4>Data Peminjaman</h4>

      {/* 🔍 SEARCH + BUTTON */}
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

      <table className="table table-dark">
        <thead>
          <tr>
            <th>No</th>
            <th>Nama</th>
            <th>NPM</th>
            <th>Jenis</th>
            <th>Tgl Pinjam</th>
            <th>Tgl Kembali</th>
            <th>Status</th>
            <th>Aksi</th>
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
                <td>
                  <span className={d.status === "dipinjam" ? "badge bg-warning" : "badge bg-success"}>
                    {d.status}
                  </span>
                </td>

                <td>
                  <button className="btn btn-success btn-sm me-2" onClick={() => ubahStatus(i)}>
                    Ubah Status
                  </button>

                  <button className="btn btn-danger btn-sm" onClick={() => hapusData(i)}>
                    Hapus
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8" className="text-center">
                Data tidak ditemukan
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Peminjaman;