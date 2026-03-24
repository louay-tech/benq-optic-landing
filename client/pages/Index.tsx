import { useState, useEffect } from "react";
import { ChevronDown, MapPin, Phone, Clock, Instagram } from "lucide-react";

const regions = [
  {
    name: "Ain Azel",
    phone: "036 68 56 89",
    mapUrl: "https://maps.app.goo.gl/4o5g6iNpx9LbTpk78?g_st=ac",
    hours: "All days open 24 hours",
  },
  {
    name: "Béjaïa",
    phone: "0793 42 49 50",
    mapUrl: "https://maps.app.goo.gl/kSxxgqzxKBA5ztAM9",
    hours: "Sun-Wed: 08:00-20:30 | Thu: 08:00-18:30 | Fri: Closed | Sat: 08:30-20:30",
  },
  {
    name: "Ain Oulmen",
    phone: "0779 81 61 64",
    mapUrl: "https://maps.app.goo.gl/uMhUMQ9zeyi394349?g_st=ac",
    hours: "All days open 24 hours",
  },
];

export default function Index() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedRegion, setExpandedRegion] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [visibleElements, setVisibleElements] = useState<Set<string>>(
    new Set()
  );

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);

      const elements = document.querySelectorAll("[data-fade-in]");
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (
          rect.top < window.innerHeight * 0.85 &&
          rect.bottom > window.innerHeight * 0.15
        ) {
          setVisibleElements((prev) =>
            new Set(prev).add((el as HTMLElement).dataset.fadeIn || "")
          );
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isVisible = (id: string) => visibleElements.has(id);

  return (
    <div className="min-h-screen bg-white text-foreground">
      {/* Navigation Bar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white shadow-sm border-b border-border"
            : "bg-white bg-opacity-95"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl font-display font-bold text-primary tracking-wide">
              BENQ OPTIC
            </h1>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#home"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Home
            </a>
            <a
              href="https://www.instagram.com/benq_optic?igsh=NDkyczF5Nmh4anA="
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Look at your beauty
            </a>
            <a
              href="tel:0797720417"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Call
            </a>
            <div className="relative group">
              <button className="text-sm font-medium text-foreground hover:text-primary transition-colors flex items-center gap-1">
                More Information
                <ChevronDown size={16} />
              </button>
              <div className="absolute top-full right-0 mt-2 bg-white border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 min-w-max">
                {regions.map((region, idx) => (
                  <a
                    key={idx}
                    href={region.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block px-4 py-3 text-sm text-foreground hover:bg-muted transition-colors first:rounded-t-lg last:rounded-b-lg"
                  >
                    {region.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-foreground hover:bg-muted rounded-lg transition-colors"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-white">
            <div className="px-4 py-4 space-y-3">
              <a
                href="#home"
                className="block text-sm font-medium text-foreground hover:text-primary"
              >
                Home
              </a>
              <a
                href="https://www.instagram.com/benq_optic?igsh=NDkyczF5Nmh4anA="
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm font-medium text-foreground hover:text-primary"
              >
                Look at your beauty
              </a>
              <a
                href="tel:0797720417"
                className="block text-sm font-medium text-foreground hover:text-primary"
              >
                Call
              </a>
              <div className="border-t border-border pt-3">
                <p className="text-xs font-semibold text-muted-foreground mb-3">
                  More Information
                </p>
                {regions.map((region, idx) => (
                  <a
                    key={idx}
                    href={region.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-sm text-foreground py-2 hover:text-primary"
                  >
                    {region.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div
            data-fade-in="hero-text"
            className={`space-y-8 transition-all duration-700 ${
              isVisible("hero-text")
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <div>
              <h1 className="text-5xl md:text-6xl font-serif font-bold text-primary mb-4 leading-tight">
                BENQ OPTIC
              </h1>
              <p className="text-xl md:text-2xl font-display tracking-wide" style={{ color: "#F5C518" }}>
                Style maîtrisé | Vision claire
              </p>
            </div>

            <p className="text-lg text-foreground leading-relaxed max-w-lg">
              Experience premium eyewear crafted for those who appreciate both
              style and clarity. Discover your perfect frame among our curated
              collection.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="https://www.instagram.com/benq_optic?igsh=NDkyczF5Nmh4anA="
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-black font-semibold rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-300 group"
                style={{ backgroundColor: "#F5C518" }}
              >
                <Instagram size={20} />
                Look at your beauty
              </a>
              <a
                href="tel:0797720417"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-black text-black font-semibold rounded-lg hover:bg-black hover:text-white transition-all duration-300 group"
                style={{ backgroundColor: "transparent" }}
              >
                <Phone size={20} />
                Call Us
              </a>
            </div>

            {/* Contact Info */}
            <div className="pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground mb-2">
                Main: 0797 72 04 17
              </p>
              <a
                href="https://www.instagram.com/benq_optic?igsh=NDkyczF5Nmh4anA="
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary hover:text-blue-600 transition-colors"
              >
                <Instagram size={18} />
                @benq_optic
              </a>
            </div>
          </div>

          {/* Image Placeholders */}
          <div
            data-fade-in="hero-images"
            className={`space-y-6 transition-all duration-700 delay-200 ${
              isVisible("hero-images")
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <div className="relative">
              <div className="aspect-square rounded-xl shadow-lg overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=600&h=600&fit=crop"
                  alt="Featured Collection"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-white border border-border rounded-lg shadow-md p-4 w-48">
                <p className="text-xs font-semibold text-primary mb-1">
                  Premium Selection
                </p>
                <p className="text-sm text-foreground">
                  Curated eyewear for every style
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-8">
              <div className="aspect-square rounded-lg shadow-md overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=300&h=300&fit=crop"
                  alt="Sunglasses"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square rounded-lg shadow-md overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1508296695146-257a814070b4?w=300&h=300&fit=crop"
                  alt="Frames"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* More Information Section */}
      <section
        data-fade-in="regions-section"
        className={`bg-muted py-16 px-4 sm:px-6 lg:px-8 transition-all duration-700 ${
          isVisible("regions-section")
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10"
        }`}
      >
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-serif font-bold mb-12 text-center" style={{ color: "#1A1A1A" }}>
            Our Locations
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {regions.map((region, idx) => (
              <div
                key={idx}
                className="bg-white rounded-lg border border-border overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300"
              >
                <button
                  onClick={() =>
                    setExpandedRegion(expandedRegion === idx ? null : idx)
                  }
                  className="w-full p-6 text-left hover:bg-muted transition-colors flex items-center justify-between"
                >
                  <h3 className="text-xl font-display font-bold text-primary">
                    {region.name}
                  </h3>
                  <ChevronDown
                    size={20}
                    className={`transition-transform duration-300 ${
                      expandedRegion === idx ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {expandedRegion === idx && (
                  <div className="border-t border-border px-6 py-6 space-y-4 bg-white">
                    <div className="space-y-3">
                      <a
                        href={region.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-start gap-3 group cursor-pointer"
                      >
                        <MapPin
                          size={20}
                          className="text-primary mt-1 flex-shrink-0 group-hover:scale-110 transition-transform"
                        />
                        <span className="text-foreground group-hover:text-primary transition-colors">
                          View on Maps
                        </span>
                      </a>

                      <a
                        href={`tel:${region.phone.replace(/\s/g, "")}`}
                        className="flex items-start gap-3 group cursor-pointer"
                      >
                        <Phone
                          size={20}
                          className="text-primary mt-1 flex-shrink-0 group-hover:scale-110 transition-transform"
                        />
                        <span className="text-foreground group-hover:text-primary transition-colors">
                          {region.phone}
                        </span>
                      </a>

                      <div className="flex items-start gap-3">
                        <Clock
                          size={20}
                          className="text-primary mt-1 flex-shrink-0"
                        />
                        <p className="text-sm text-foreground">{region.hours}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-white py-12 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: "#1A1A1A" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-display font-bold mb-4">
                BENQ OPTIC
              </h3>
              <p className="text-white/80">
                Premium eyewear for those who appreciate style and clarity.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-white/80 text-sm">
                <li>
                  <a
                    href="https://www.instagram.com/benq_optic?igsh=NDkyczF5Nmh4anA="
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="tel:0797720417"
                    className="hover:text-white transition-colors"
                  >
                    Call Us
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <p className="text-white/80 text-sm mb-2">0797 72 04 17</p>
              <p className="text-white/60 text-xs">
                Available across Ain Azel, Béjaïa, and Ain Oulmen
              </p>
            </div>
          </div>

          <div className="border-t border-white/20 pt-8 text-center text-white/60 text-sm">
            <p>
              &copy; 2024 BENQ OPTIC. All rights reserved. Style maîtrisé |
              Vision claire
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
