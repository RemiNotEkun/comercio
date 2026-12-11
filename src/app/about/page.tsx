
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ArrowUpRight,
  ShieldCheck,
  Award,
  Lightbulb,
  Handshake,
} from "lucide-react";

const values = [
  {
    number: "01",
    title: "Integrity",
    description:
      "We believe in honesty, transparency and accountability in every relationship and every project.",
    icon: Handshake,
  },
  {
    number: "02",
    title: "Excellence",
    description:
      "We pursue high standards in our products, installations, service delivery and customer experience.",
    icon: Award,
  },
  {
    number: "03",
    title: "Innovation",
    description:
      "We embrace practical ideas and improved engineering approaches to meet changing client needs.",
    icon: Lightbulb,
  },
  {
    number: "04",
    title: "Safety",
    description:
      "We place the protection of people, property and the environment at the heart of our work.",
    icon: ShieldCheck,
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main>
        {/* Page Hero */}
        <section className="relative overflow-hidden bg-[#080808] px-6 pb-24 pt-36 text-white md:px-12 md:pb-32 lg:px-20">
          <div className="absolute -right-20 top-20 h-80 w-80 rounded-full bg-[#83A52F]/10 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">
            <p className="mb-6 text-xs font-bold uppercase tracking-[0.3em] text-[#83A52F]">
              About Comercio International Limited
            </p>

            <h1 className="max-w-5xl text-5xl font-bold leading-[1.08] tracking-tight md:text-6xl lg:text-7xl">
              Engineering Solutions.
              <span className="block text-[#83A52F]">
                Building Confidence.
              </span>
            </h1>

            <div className="mt-10 flex flex-col justify-between gap-8 border-t border-white/15 pt-8 md:flex-row md:items-end">
              <p className="max-w-2xl text-base leading-8 text-white/55">
                We provide dependable water storage, fire protection and
                integrated safety solutions designed to meet the needs of
                businesses, institutions and communities across Nigeria.
              </p>

              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center gap-3 text-sm font-semibold text-[#83A52F] transition-colors hover:text-white"
              >
                Talk to Our Team
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        {/* Company Introduction */}
        <section className="bg-white px-6 py-24 md:px-12 lg:px-20 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#83A52F]">
                Who We Are
              </p>

              <h2 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-[#080808] md:text-5xl">
                A Partner in Reliable Engineering.
              </h2>
            </div>

            <div className="space-y-6 text-base leading-8 text-gray-500">
              <p>
                Comercio International Limited is a Nigerian engineering
                company specialising in the sales and installation of water
                tanks, fire pump systems and integrated safety solutions.
              </p>

              <p>
                Our work focuses on providing practical, dependable solutions
                that support effective water storage, fire protection and
                safety across different facilities and project environments.
              </p>

              <p>
                From supplying and installing water storage systems to
                delivering fire protection and integrated safety solutions,
                we are committed to quality workmanship, professional service
                and lasting client relationships.
              </p>
            </div>
          </div>
        </section>

        {/* Mission and Vision */}
        <section className="bg-[#F7F7F5] px-6 py-24 md:px-12 lg:px-20 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="mb-14 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#83A52F]">
                Our Direction
              </p>

              <h2 className="mt-5 text-4xl font-bold tracking-tight text-[#080808] md:text-5xl">
                What Drives Us Forward.
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <article className="bg-[#080808] p-9 text-white md:p-12">
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#83A52F]">
                  01 / Our Mission
                </span>

                <h3 className="mt-8 text-3xl font-bold">
                  Our Purpose
                </h3>

                <p className="mt-6 text-sm leading-8 text-white/55">
                  To provide water tanks, fire pumps and safety systems that
                  meet applicable local and international standards, while
                  delivering excellent quality and dependable service to our
                  clients.
                </p>
              </article>

              <article className="bg-[#83A52F] p-9 text-[#080808] md:p-12">
                <span className="text-xs font-bold uppercase tracking-[0.25em]">
                  02 / Our Vision
                </span>

                <h3 className="mt-8 text-3xl font-bold">
                  Our Aspiration
                </h3>

                <p className="mt-6 text-sm leading-8 text-black/70">
                  To be recognised for providing world-class water tanks,
                  fire pumps and safety systems through quality, reliability
                  and professional engineering solutions.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="bg-white px-6 py-24 md:px-12 lg:px-20 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#83A52F]">
                Our Core Values
              </p>

              <h2 className="mt-5 text-4xl font-bold tracking-tight text-[#080808] md:text-5xl">
                The Principles Behind Our Work.
              </h2>

              <p className="mt-6 text-base leading-8 text-gray-500">
                Our values shape how we work, how we serve our clients and
                how we approach every engineering project.
              </p>
            </div>

            <div className="mt-16 grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((value) => {
                const Icon = value.icon;

                return (
                  <article
                    key={value.number}
                    className="group border-t border-black/10 px-5 py-9 transition-colors duration-300 hover:bg-[#F7F7F5] sm:px-7"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold tracking-widest text-[#83A52F]">
                        {value.number}
                      </span>

                      <Icon
                        size={23}
                        className="text-[#83A52F] transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>

                    <h3 className="mt-10 text-2xl font-bold text-[#080808]">
                      {value.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-gray-500">
                      {value.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="bg-[#080808] px-6 py-20 text-white md:px-12 lg:px-20">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#83A52F]">
                Let&apos;s Work Together
              </p>

              <h2 className="mt-5 max-w-2xl text-3xl font-bold leading-tight md:text-5xl">
                Looking for a dependable engineering partner?
              </h2>
            </div>

            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-4 bg-[#83A52F] px-7 py-5 text-sm font-bold text-black transition-colors hover:bg-white"
            >
              Contact Comercio
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
