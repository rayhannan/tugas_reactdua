import React from "react";

export default function Team() {
  return (
    <section className="container mt-5">
      <h2 className="section-title">Our Team</h2>

      <div className="row g-4 justify-content-center">
        <div className="col-md-4">
          <div className="team-card text-center p-4">
            <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Team" />
            <h4 className="mt-3">Andi Saputra</h4>
            <p className="text-light">Front-End Developer</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="team-card text-center p-4">
            <img src="https://randomuser.me/api/portraits/women/45.jpg" alt="Team" />
            <h4 className="mt-3">Putri Amanda</h4>
            <p className="text-light">UI/UX Designer</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="team-card text-center p-4">
            <img src="https://randomuser.me/api/portraits/men/12.jpg" alt="Team" />
            <h4 className="mt-3">Dimas Pratama</h4>
            <p className="text-light">Fullstack Engineer</p>
          </div>
        </div>
      </div>
    </section>
  );
}