import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="font-playfair text-2xl font-bold text-blue-900">
          Zeeshan <span className="text-amber-500">Travel</span>
        </Link>
        <div className="hidden md:flex gap-8 font-semibold text-slate-700">
          <Link href="/" className="hover:text-blue-700 transition-colors">Home</Link>
          <Link href="/about" className="hover:text-blue-700 transition-colors">About</Link>
          <Link href="/services" className="hover:text-blue-700 transition-colors">Services</Link>
          <Link href="/countries" className="hover:text-blue-700 transition-colors">Countries</Link>
          <Link href="/jobs" className="hover:text-blue-700 transition-colors">Job Opportunities</Link>
          <Link href="/contact" className="hover:text-blue-700 transition-colors">Contact</Link>
        </div>
        <Link href="/contact" className="bg-blue-700 text-white px-6 py-2 rounded-full font-bold hover:bg-blue-800 transition-colors">
          Book Now
        </Link>
      </div>
    </nav>
  );
}