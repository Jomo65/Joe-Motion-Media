import React from "react";

export default function JoeMotionMedia() {
  return (
    <div className="bg-black text-white font-sans">
      {/* HERO SECTION */}
      <section className="h-screen flex flex-col justify-center items-center text-center px-6" style={{backgroundImage: "url('/PLACEHOLDER-HERO-IMAGE.jpg')", backgroundSize: 'cover', backgroundPosition: 'center'}}>
        <div className="bg-black/60 p-8 rounded-2xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-4">Joe Motion Media</h1>
          <p className="text-lg md:text-xl mb-6">Cinematic. Authentic. Story-Driven.</p>
          <p className="mb-6">Contact directly to book your shoot</p>
          <button className="bg-white text-black px-6 py-3 rounded-2xl">Contact Me</button>
        </div>
      </section>

      {/* PORTFOLIO SECTION */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-8 text-center">Portfolio</h2>
        <h3 className="text-2xl mb-4">Photography</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          <img src="/photo1.jpg" alt="placeholder" className="rounded-2xl" />
          <img src="/photo2.jpg" alt="placeholder" className="rounded-2xl" />
          <img src="/photo3.jpg" alt="placeholder" className="rounded-2xl" />
        </div>

        <h3 className="text-2xl mb-4">Videography</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="aspect-video bg-gray-800 flex items-center justify-center rounded-2xl">Video Placeholder</div>
          <div className="aspect-video bg-gray-800 flex items-center justify-center rounded-2xl">Video Placeholder</div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="bg-gray-900 py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-center">Services</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              "Professional Headshots",
              "Graduation Photos",
              "Film Cinematography",
              "Actor Headshots / Photo Shoots",
              "Audition Recordings",
              "Promotional Material",
              "Other"
            ].map((service, index) => (
              <div key={index} className="bg-black p-6 rounded-2xl">
                <h3 className="text-xl font-semibold mb-2">{service}</h3>
                <p className="text-sm mb-2">Description of service goes here.</p>
                <p className="font-bold">$XXX</p>
              </div>
            ))}
          </div>
          <p className="text-center mt-8">Have something else in mind? Reach out and let’s make it happen.</p>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="py-16 px-6 max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6">About Me</h2>
        <p className="text-lg">Insert your bio here. Talk about your background, your style, and what makes your work unique.</p>
      </section>

      {/* CONTACT SECTION */}
      <section className="bg-gray-900 py-16 px-6 text-center">
        <h2 className="text-4xl font-bold mb-6">Contact</h2>
        <p className="mb-4">Email: your@email.com</p>
        <p className="mb-4">Phone: (123) 456-7890</p>
        <p className="mb-6">For booking, please reach out directly.</p>
        <button className="bg-white text-black px-6 py-3 rounded-2xl">Get in Touch</button>
      </section>

      {/* FOOTER */}
      <footer className="py-6 text-center text-sm bg-black">
        © {new Date().getFullYear()} Joe Motion Media. All rights reserved.
      </footer>
    </div>
  );
}
