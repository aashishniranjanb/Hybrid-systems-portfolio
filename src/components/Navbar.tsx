"use client";

export default function Navbar() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#020617]/70 backdrop-blur-md border-b border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <span className="text-slate-200 font-medium">
          Aashish<span className="text-blue-400">.ECE</span>
        </span>

        <div className="hidden md:flex gap-6 text-sm text-slate-400">
          <button onClick={() => scrollToSection('safe-iot')} className="hover:text-slate-200 transition-colors cursor-pointer">
            Work
          </button>
          <button onClick={() => scrollToSection('credentials')} className="hover:text-slate-200 transition-colors cursor-pointer">
            Credentials
          </button>
          <button onClick={() => scrollToSection('timeline')} className="hover:text-slate-200 transition-colors cursor-pointer">
            Timeline
          </button>
        </div>
      </div>
    </nav>
  );
}
