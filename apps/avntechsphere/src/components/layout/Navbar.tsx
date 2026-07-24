"use client";

import Link from "next/link";
import { Menu, Shield } from "lucide-react";
import { NAVIGATION, SITE_CONFIG } from "@/lib/constants";
import Button from "@/components/common/Button";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">

        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-bold text-white"
        >
          <Shield className="h-7 w-7 text-blue-500" />
          <span>{SITE_CONFIG.name}</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 lg:flex">
          {NAVIGATION.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-slate-300 transition hover:text-blue-400"
            >
              {item.title}
            </Link>
          ))}
        </nav>

        {/* Right Side */}
        <div className="hidden items-center gap-3 lg:flex">
          <Button href="/contact" variant="outline">
            Contact
          </Button>

          <Button href="/articles">
            Explore
          </Button>
        </div>

        {/* Mobile Icon (menu functionality will come later) */}
        <button
          className="rounded-lg border border-slate-700 p-2 text-white lg:hidden"
          aria-label="Open menu"
        >
          <Menu size={22} />
        </button>

      </div>
    </header>
  );
}
