import React from "react";

export default function App() {
  return (
    <div>
      <header className="navbar">
        <div className="container navbar-inner">
          <div className="logo">Sensive</div>
          <ul className="nav-links">
            <li>Home</li>
            <li>Archive</li>
            <li>Category</li>
            <li>Pages</li>
            <li>Contact</li>
          </ul>
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <div>
            <div className="small">Tours &amp; Travels</div>
            <h1>Amazing Places on Earth</h1>
            <p className="date">December 12, 2018</p>
          </div>
        </section>

        <section className="cards">
          {[1, 2, 3].map((i) => (
            <article key={i} className="card">
              <span className="badge">FASHION</span>
              <h3>New york fashion week's continued the evolution</h3>
              <p className="meta">2 days ago</p>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
