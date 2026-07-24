import { ShieldCheck, ArrowRight } from "lucide-react";
import Button from "@/components/common/Button";
import { SITE_CONFIG } from "@/lib/constants";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-950">
      <div className="container py-24 md:py-32">

        <div className="max-w-3xl">

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
            <ShieldCheck className="h-4 w-4" />
            Cybersecurity Knowledge & Services
          </div>

          <h1 className="text-5xl font-extrabold leading-tight md:text-7xl">
            Secure Today.
            <br />
            <span className="gradient-text">
              Empower Tomorrow.
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-400">
            {SITE_CONFIG.description}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <Button href="/articles">
              Explore Articles
            </Button>

            <Button
              href="/tools"
              variant="outline"
            >
              Free Security Tools
            </Button>

          </div>

          <div className="mt-12 flex items-center gap-2 text-blue-400">
            <ArrowRight size={18} />
            <span>
              Learn • Protect • Grow
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}
