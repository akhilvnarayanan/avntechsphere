import Link from "next/link";
import { Shield } from "lucide-react";
import { NAVIGATION, SITE_CONFIG } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="container py-12">

        <div className="grid gap-10 md:grid-cols-3">

          <div>
            <div className="mb-4 flex items-center gap-2">
              <Shield className="h-6 w-6 text-blue-500" />
              <h3 className="text-xl font-bold">{SITE_CONFIG.name}</h3>
            </div>

            <p className="text-slate-400">
              {SITE_CONFIG.tagline}
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Quick Links</h4>

            <div className="space-y-2">
              {NAVIGATION.map((item) => (
                <div key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 hover:text-blue-400"
                  >
                    {item.title}
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">
              Contact
            </h4>

            <p className="text-slate-400">
              {SITE_CONFIG.email}
            </p>
          </div>

        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
        </div>

      </div>
    </footer>
  );
}
