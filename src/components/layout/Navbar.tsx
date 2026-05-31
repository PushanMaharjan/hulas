import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Container from "../common/Container";
import Button from "../common/Button";
import hulasLogo from "../../assets/hulas.svg";
import hulasFilledLogo from "../../assets/hulas_filled.svg";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const linkClass = `group relative text-sm font-medium transition-all duration-300 ${
    scrolled ? "text-primary" : "text-white"
  }`;

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "bg-white/90 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <Container>
        <nav className="flex h-16 items-center justify-between">
          <div className="relative h-12 w-32 cursor-pointer">
            <img
              src={hulasLogo}
              alt="Hulas"
              className={`absolute inset-0 h-10 md:h-12 w-auto transition-opacity duration-500 ease-in-out ${
                scrolled ? "opacity-0" : "opacity-100"
              }`}
            />

            <img
              src={hulasFilledLogo}
              alt="Hulas Filled"
              className={`absolute inset-0 h-10 md:h-12 w-auto transition-opacity duration-500 ease-in-out ${
                scrolled ? "opacity-100" : "opacity-0"
              }`}
            />
          </div>

          <div className="hidden items-center gap-10 md:flex">
            <a href="#product" className={linkClass}>
              <span className="transition-opacity duration-300 group-hover:opacity-80">
                Product
              </span>
              <span
                className={`absolute left-0 -bottom-1 h-0.5 w-0 transition-all duration-300 group-hover:w-full ${
                  scrolled ? "bg-primary" : "bg-white"
                }`}
              />
            </a>

            <a href="#company" className={linkClass}>
              <span className="transition-opacity duration-300 group-hover:opacity-80">
                Company
              </span>
              <span
                className={`absolute left-0 -bottom-1 h-0.5 w-0 transition-all duration-300 group-hover:w-full ${
                  scrolled ? "bg-primary" : "bg-white"
                }`}
              />
            </a>

            <a href="#contact" className={linkClass}>
              <span className="transition-opacity duration-300 group-hover:opacity-80">
                Contact
              </span>
              <span
                className={`absolute left-0 -bottom-1 h-0.5 w-0 transition-all duration-300 group-hover:w-full ${
                  scrolled ? "bg-primary" : "bg-white"
                }`}
              />
            </a>

            <Button className="rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-white transition hover:scale-105">
              Get Started
            </Button>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden"
          >
            {mobileOpen ? (
              <X
                size={24}
                className={scrolled ? "text-primary" : "text-white"}
              />
            ) : (
              <Menu
                size={24}
                className={scrolled ? "text-primary" : "text-white"}
              />
            )}
          </button>
        </nav>
      </Container>

      <div
        className={`overflow-hidden transition-all duration-300 md:hidden ${
          mobileOpen ? "max-h-96" : "max-h-0"
        }`}
      >
        <div className="border-t border-border/50 bg-background/95 backdrop-blur-xl">
          <div className="flex flex-col divide-y divide-border/50 px-6 py-2">
            <a
              href="#product"
              className="py-4 text-sm font-medium text-primarytext transition-colors hover:text-primary"
            >
              Product
            </a>

            <a
              href="#company"
              className="py-4 text-sm font-medium text-primarytext transition-colors hover:text-primary"
            >
              Company
            </a>

            <a
              href="#contact"
              className="py-4 text-sm font-medium text-primarytext transition-colors hover:text-primary"
            >
              Contact
            </a>

            <div className="pt-5 pb-3">
              <Button className="w-full rounded-xl bg-primary py-3 text-sm font-medium text-white transition-all duration-300 hover:opacity-90">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
