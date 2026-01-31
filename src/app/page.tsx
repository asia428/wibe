import React from "react";

const page = () => {
  return (
    <main className="bg-slate-100">

      {/* ================= HEADER ================= */}
      <header className="bg-slate-900 text-white p-4">
        <nav className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">My Portfolio</h1>
          <ul className="flex gap-6">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* ================= HOME / LANDING ================= */}
      <section id="home" className="py-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 items-center">

          <img src="/school.jpg" className="rounded-xl" />

          <figure className="bg-white p-8 rounded-xl text-center space-y-4">
            <img
              src="/profile.jpg"
              className="w-24 h-24 rounded-full mx-auto"
            />
            <p className="text-lg font-medium">
              I am a Frontend Developer using Next.js & Tailwind CSS
            </p>
            <h3 className="text-sky-500 font-bold">Asia Parus</h3>
          </figure>

          <img src="/school.jpg" className="rounded-xl" />

        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section id="about" className="py-16 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">About Me</h2>
          <p className="text-slate-600">
            I am learning Next.js, Tailwind CSS and building modern
            portfolio websites.
          </p>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section id="contact" className="py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Contact</h2>
          <p>Email: example@gmail.com</p>
          <p>Phone: 0300-0000000</p>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-slate-900 text-white text-center p-4">
        © 2026 My Portfolio. All Rights Reserved.
      </footer>

    </main>
  );
};

export default page;

