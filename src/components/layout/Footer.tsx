import fb from "../../assets/fb.svg";
import ig from "../../assets/ig.svg";
import yt from "../../assets/yt.svg";
import x from "../../assets/x.svg";
import hulasFilledLogo from "../../assets/hulas_filled.svg";
import Container from "../common/Container";

const Facebook = () => <img src={fb} alt="Facebook" />;
const Instagram = () => <img src={ig} alt="Instagram" />;
const Youtube = () => <img src={yt} alt="Youtube" />;
const X = () => <img src={x} alt="X" />;

export default function Footer() {
  return (
    <footer className="bg-primarytext text-white">
      <Container>
        <div className="py-20 border-b border-white/10">
          <div className="grid gap-12 lg:grid-cols-6">
            <div className="lg:col-span-2">
              <div className="text-3xl font-semibold">
                <img
                  src={hulasFilledLogo}
                  alt="Hulas Filled"
                  className={` h-10 md:h-12 w-auto transition-opacity duration-500 ease-in-out`}
                />
              </div>

              <p className="mt-5 text-white/60 leading-relaxed max-w-sm">
                Premium appliances designed for modern Nepalese homes,
                delivering reliability, performance, and everyday comfort.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-medium uppercase tracking-wider text-white">
                About
              </h3>

              <ul className="mt-5 space-y-3">
                <li>
                  <a
                    href="#"
                    className="text-white/60 hover:text-primary transition"
                  >
                    Company
                  </a>
                </li>

                <li>
                  <a
                    href="#"
                    className="text-white/60 hover:text-primary transition"
                  >
                    Our Story
                  </a>
                </li>

                <li>
                  <a
                    href="#"
                    className="text-white/60 hover:text-primary transition"
                  >
                    Locations
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-medium uppercase tracking-wider text-white">
                Products
              </h3>

              <ul className="mt-5 space-y-3">
                <li>
                  <a
                    href="#"
                    className="text-white/60 hover:text-primary transition"
                  >
                    Refrigerators
                  </a>
                </li>

                <li>
                  <a
                    href="#"
                    className="text-white/60 hover:text-primary transition"
                  >
                    Washing Machines
                  </a>
                </li>

                <li>
                  <a
                    href="#"
                    className="text-white/60 hover:text-primary transition"
                  >
                    Kitchen Appliances
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-medium uppercase tracking-wider text-white">
                Support
              </h3>

              <ul className="mt-5 space-y-3">
                <li>
                  <a
                    href="#"
                    className="text-white/60 hover:text-primary transition"
                  >
                    Service Centers
                  </a>
                </li>

                <li>
                  <a
                    href="#"
                    className="text-white/60 hover:text-primary transition"
                  >
                    Product Support
                  </a>
                </li>

                <li>
                  <a
                    href="#"
                    className="text-white/60 hover:text-primary transition"
                  >
                    FAQs
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-medium uppercase tracking-wider text-white">
                Warranty
              </h3>

              <ul className="mt-5 space-y-3">
                <li>
                  <a
                    href="#"
                    className="text-white/60 hover:text-primary transition"
                  >
                    Register Product
                  </a>
                </li>

                <li>
                  <a
                    href="#"
                    className="text-white/60 hover:text-primary transition"
                  >
                    Warranty Policy
                  </a>
                </li>

                <li>
                  <a
                    href="#"
                    className="text-white/60 hover:text-primary transition"
                  >
                    Claim Support
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="py-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div>
            <p className="text-white/50 text-sm uppercase tracking-wider">
              Contact
            </p>

            <p className="mt-2 text-lg">support@hulas.com.np</p>

            <p className="text-white/60 mt-1">+977 1 444 5555</p>
          </div>

          <div className="flex items-center gap-5">
            {[Facebook, Instagram, Youtube, X].map((Icon, index) => (
              <a
                key={index}
                href="#"
                className="h-8 w-8 rounded-full border border-white/10 flex items-center justify-center text-white/70 hover:bg-primary hover:border-primary hover:text-white transition"
              >
                {Icon()}
              </a>
            ))}
          </div>
        </div>

        <div className="py-6 border-t border-white/10 flex flex-col md:flex-row gap-4 items-center justify-between">
          <p className="text-sm text-white/40">
            © 2026 Neo. All rights reserved.
          </p>

          <div className="flex items-center gap-6 text-sm text-white/40">
            <a href="#" className="hover:text-primary transition">
              Privacy Policy
            </a>

            <a href="#" className="hover:text-primary transition">
              Terms of Service
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
