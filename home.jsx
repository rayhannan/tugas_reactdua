import React from "react";

export default function Home() {
  return (
    <div>
      {/* ================= HOME ================= */}
      <section className="home-container">
        <img
          className="home-logo"
          src="https://vitejs.dev/logo.svg"
          alt="Logo"
        />
        <h1 className="home-title">Welcome to My Web Project</h1>
        <p className="home-desc">
          Halaman ini telah dirapikan menggunakan styling custom dan Bootstrap.  
          Jelajahi bagian Team dan Contact untuk melihat komponennya.
        </p>
      </section>
    </div>
  );
}
