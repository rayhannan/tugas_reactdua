import React from "react";

export default function Contact() {
  return (
    <section className="container mt-5">
      <h2 className="section-title">Contact Us</h2>

      <div className="contact-section">
        <form>
          <div className="mb-3">
            <label className="form-label">Nama Lengkap</label>
            <input type="text" className="form-control" placeholder="Masukkan nama..." />
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input type="email" className="form-control" placeholder="Masukkan email..." />
          </div>

          <div className="mb-3">
            <label className="form-label">Pesan</label>
            <textarea className="form-control" rows="4" placeholder="Tulis pesan..."></textarea>
          </div>

          <button className="btn btn-light w-100 mt-2 fw-bold">Kirim Pesan</button>
        </form>
      </div>
    </section>
  );
}
