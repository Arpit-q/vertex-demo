import Link from "next/link"
import { Mail, Phone, MapPin } from "lucide-react"

const navigationLinks = [
  { href: "/", label: "Home" },
  { href: "/capabilities", label: "Capabilities" },
  { href: "/products", label: "Products" },
  { href: "/industries", label: "Industries" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
]

const services = [
  "CNC Milling",
  "CNC Turning",
  "Prototype Development",
  "Production Machining",
  "Secondary Operations",
]

export function Footer() {
  return (
    <footer className="bg-[#1E2A38] text-[#F7F7F5]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 rounded bg-[#B08968] flex items-center justify-center">
                <span className="text-white font-bold text-lg font-[family-name:var(--font-poppins)]">V</span>
              </div>
              <div>
                <p className="text-lg font-semibold font-[family-name:var(--font-poppins)]">Vertex</p>
                <p className="text-xs text-[#6B6F72] -mt-1">Precision Components</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Precision CNC machining services for automotive, industrial machinery, 
              and engineering applications. Delivering quality components since 2016.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#B08968] mb-4 font-[family-name:var(--font-poppins)]">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#B08968] mb-4 font-[family-name:var(--font-poppins)]">
              Services
            </h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-sm text-gray-400">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#B08968] mb-4 font-[family-name:var(--font-poppins)]">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#B08968] flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-400">
                  Plot 45, MIDC Industrial Area<br />
                  Pimpri-Chinchwad, Pune 411018<br />
                  Maharashtra, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-[#B08968] flex-shrink-0" />
                <a href="tel:+912027654321" className="text-sm text-gray-400 hover:text-white transition-colors">
                  +91 20 2765 4321
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-[#B08968] flex-shrink-0" />
                <a href="mailto:info@vertexprecision.in" className="text-sm text-gray-400 hover:text-white transition-colors">
                  info@vertexprecision.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400">
              © {new Date().getFullYear()} Vertex Precision Components. All rights reserved.
            </p>
            <p className="text-sm text-gray-500">
              Precision CNC Machining Services for Engineering Industries
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
