import React from 'react';

export function Footer() {
  return (
    <footer className="border-t border-neutral-200/80 bg-white py-12 mt-20 text-xs text-neutral-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-1 text-base font-black tracking-tight text-neutral-900 mb-1">
            TechDB<span className="text-emerald-500">.</span>
          </div>
          <p className="text-neutral-500 text-xs">
            © {new Date().getFullYear()} TechDB. Precision Specifications. Curating the finest in modern mobile technology.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-neutral-600 font-medium">
          <a href="#" className="hover:text-black transition-colors">The Studio</a>
          <a href="#" className="hover:text-black transition-colors">About</a>
          <a href="#" className="hover:text-black transition-colors">Privacy Protocol</a>
          <a href="#" className="hover:text-black transition-colors">Editorial Guidelines</a>
          <a href="#" className="hover:text-black transition-colors">Concierge</a>
          <a href="#" className="hover:text-black transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
}
