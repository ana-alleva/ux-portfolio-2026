import { ArrowUpRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contactData } from "@/data/contact";
import { navData } from "@/data/navBar";
import avatar from "@/assets/alleva-ana.png";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-28 px-6 py-14 md:px-8 md:py-20">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/10 bg-card px-6 py-16 md:rounded-[3rem] md:px-16 md:py-24">
        {/* Glow */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-pink-500/40 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-violet-500/30 blur-[120px]" />

        <div className="relative grid items-center gap-12 lg:grid-cols-[1fr_auto]">
          <div className="flex flex-col items-start">
            <span className="flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-sm text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              {contactData.badge}
            </span>

            <h2 className="mt-8 text-5xl leading-[0.95] tracking-tight text-white md:text-8xl">
              {contactData.title}
            </h2>

            <p className="mt-8 max-w-xl text-base leading-7 text-primary md:text-xl">
              {contactData.description}
            </p>

            <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a
                href={contactData.buttons.linkedin.href}
                target="_blank"
                rel="noreferrer"
              >
                <Button
                  size="lg"
                  className="group h-12 w-full gap-2 rounded-full px-7 text-base sm:w-auto"
                >
                  {contactData.buttons.linkedin.label}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Button>
              </a>

              <a href={contactData.buttons.email.href}>
                <Button
                  size="lg"
                  variant="outline"
                  className="group h-12 w-full gap-2 rounded-full border-white/30 px-7 text-base hover:border-pink-500 hover:bg-pink-500 hover:text-white sm:w-auto"
                >
                  <Mail className="h-4 w-4" />
                  {contactData.buttons.email.label}
                </Button>
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-48 md:w-72">
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-pink-500 to-violet-500 opacity-60 blur-2xl" />
            <img
              src={avatar}
              alt={navData.title}
              draggable={false}
              onContextMenu={(event) => event.preventDefault()}
              className="animate-float-slow relative h-auto w-full rounded-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
