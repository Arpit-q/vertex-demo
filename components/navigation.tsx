"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/capabilities", label: "Capabilities" },
  { href: "/products", label: "Products" },
  { href: "/industries", label: "Industries" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
]

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full bg-[#F7F7F5] border-b border-[#E5E4E0]">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 rounded bg-[#1E2A38] flex items-center justify-center">
              <span className="text-white font-bold text-lg font-[family-name:var(--font-poppins)]">V</span>
            </div>
            <div className="hidden sm:block">
              <p className="text-lg font-semibold text-[#1E2A38] font-[family-name:var(--font-poppins)]">Vertex</p>
              <p className="text-xs text-[#6B6F72] -mt-1">Precision Components</p>
            </div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex lg:items-center lg:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#6B6F72] hover:text-[#1E2A38] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden lg:flex">
          <Button
            asChild
            className="bg-[#B08968] hover:bg-[#9A7555] text-white font-medium px-6"
          >
            <Link href="/contact">Request Quote</Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="lg:hidden p-2 text-[#1E2A38]"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#F7F7F5] border-t border-[#E5E4E0]">
          <div className="px-6 py-4 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block text-sm font-medium text-[#6B6F72] hover:text-[#1E2A38] transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Button
              asChild
              className="w-full bg-[#B08968] hover:bg-[#9A7555] text-white font-medium"
            >
              <Link href="/contact">Request Quote</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
