import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="min-h-screen bg-[#030f07] flex items-center">
      <div className="max-w-3xl mx-auto px-6 lg:px-10 py-32">
        <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-4">404</p>
        <h1
          className="text-white text-4xl md:text-5xl font-black mb-6"
          style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
        >
          This page is not on the site
        </h1>
        <p className="text-white/55 text-lg leading-relaxed mb-10">
          The address may be old, or it was typed incorrectly. Use one of the pages below.
        </p>
        <nav className="flex flex-wrap gap-4 text-sm">
          <Link to="/" className="text-[#a8d5a2] no-underline hover:text-white">Home</Link>
          <Link to="/about" className="text-[#a8d5a2] no-underline hover:text-white">About</Link>
          <Link to="/services" className="text-[#a8d5a2] no-underline hover:text-white">Services</Link>
          <Link to="/partners" className="text-[#a8d5a2] no-underline hover:text-white">Partners</Link>
          <Link to="/contact" className="text-[#a8d5a2] no-underline hover:text-white">Contact</Link>
        </nav>
      </div>
    </section>
  )
}
