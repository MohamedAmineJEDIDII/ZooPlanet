import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#f5f5f0] border-t border-gray-200 py-10 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* Logo + description + icons */}
          <div className="flex flex-col gap-4">
            
            <Image
              src="/Logo.png"       
              alt="ZooPlanet Logo"
              width={140}
              height={48}
              className="object-contain"
            />

            <p className="text-sm text-gray-500 leading-relaxed max-w-[180px]">
              The Organic Curator for your beloved companions. Dedicated to quality,
              health, and design-led pet wellness.
            </p>

            {/* Icônes sociales */}
            <div className="flex gap-3 mt-1">
              {/* Globe */}
              <a href="#" aria-label="Website" className="text-gray-400 hover:text-gray-600 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10A15.3 15.3 0 0 1 12 2z"/>
                </svg>
              </a>
              {/* Message / Chat */}
              <a href="#" aria-label="Chat" className="text-gray-400 hover:text-gray-600 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                </svg>
              </a>
              {/* Email */}
              <a href="#" aria-label="Email" className="text-gray-400 hover:text-gray-600 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-sm font-semibold text-gray-800 mb-4">Explore</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="#" className="hover:text-gray-800 transition-colors">Explore</a></li>
              <li><a href="#" className="hover:text-gray-800 transition-colors">Pet Supplies</a></li>
              <li><a href="#" className="hover:text-gray-800 transition-colors">New Arrivals</a></li>
              <li><a href="#" className="hover:text-gray-800 transition-colors">Expert Advice</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold text-gray-800 mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="#" className="hover:text-gray-800 transition-colors">Company</a></li>
              <li><a href="#" className="hover:text-gray-800 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-gray-800 transition-colors">Sustainability</a></li>
              <li><a href="#" className="hover:text-gray-800 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-sm font-semibold text-gray-800 mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="#" className="hover:text-gray-800 transition-colors">Customer Service</a></li>
              <li><a href="#" className="hover:text-gray-800 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-gray-800 transition-colors">Shipping</a></li>
              <li><a href="#" className="hover:text-gray-800 transition-colors">Returns</a></li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 pt-6 border-t border-gray-200 text-center text-xs text-gray-400">
          © 2026 ZooPlanet. The Organic Curator for your beloved companions.
        </div>
      </div>
    </footer>
  );
}
