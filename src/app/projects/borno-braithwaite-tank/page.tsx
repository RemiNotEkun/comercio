
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function BornoTankProject() {
  return (
    <main className="bg-[#F7F7F5]">
      <Navbar />

      {/* Project Hero */}
      <section className="px-6 md:px-12 lg:px-20 pt-16 pb-14">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#83A52F] transition-colors mb-12"
        >
          <ArrowLeft size={16} />
          Back to Projects
        </Link>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-[#83A52F] text-xs font-bold tracking-[0.25em] uppercase mb-6">
              Water Storage / Project 001
            </p>

            <h1 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.08] text-black">
              392,000L
              <br />
              <span className="text-[#83A52F]">
                Braithwaite
              </span>
              <br />
              Water Tank
            </h1>

            <p className="mt-7 text-gray-600 text-base md:text-lg leading-8 max-w-lg">
              Supply and installation of a large-capacity galvanized steel
              Braithwaite water tank in Borno State, delivered in 2023.
            </p>

            <div className="grid grid-cols-2 gap-8 mt-10 border-t border-gray-300 pt-7 max-w-md">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-widest">
                  Location
                </p>
                <p className="font-semibold text-black mt-2">Borno State</p>
              </div>

              <div>
                <p className="text-xs text-gray-500 uppercase tracking-widest">
                  Completion Year
                </p>
                <p className="font-semibold text-black mt-2">2023</p>
              </div>

              <div>
                <p className="text-xs text-gray-500 uppercase tracking-widest">
                  Capacity
                </p>
                <p className="font-semibold text-black mt-2">392,000 Litres</p>
              </div>

              <div>
                <p className="text-xs text-gray-500 uppercase tracking-widest">
                  Tank Type
                </p>
                <p className="font-semibold text-black mt-2">
                  Galvanized Steel
                </p>
              </div>
            </div>
          </div>

          <div className="relative min-h-[350px] md:min-h-[520px] bg-[#E5E6E0] overflow-hidden">
            <Image
              src="/images/projects/borno-tank/main.jpg"
              alt="392,000 litre Braithwaite water tank project in Borno State"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Project Overview */}
      <section className="bg-white px-6 md:px-12 lg:px-20 py-20">
        <div className="grid lg:grid-cols-3 gap-12">
          <div>
            <p className="text-[#83A52F] text-xs font-bold tracking-[0.25em] uppercase mb-4">
              Project Overview
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-black">
              Built for dependable water storage.
            </h2>
          </div>

          <div className="lg:col-span-2">
            <p className="text-gray-600 leading-8">
              In 2023, Comercio International Limited undertook the supply
              and installation of a 392,000-litre galvanized steel
              Braithwaite water tank in Borno State. The project demonstrates
              our experience in delivering large-capacity water storage
              infrastructure.
            </p>

            <p className="text-gray-600 leading-8 mt-6">
              From tank supply to installation, our focus is on providing
              practical water storage solutions that meet project requirements
              and support dependable operation.
            </p>

            <div className="grid sm:grid-cols-2 gap-5 mt-10">
              <div className="bg-[#F7F7F5] p-6">
                <p className="text-xs uppercase tracking-widest text-gray-500 mb-3">
                  Project Scope
                </p>
                <p className="text-black font-semibold">
                  Supply and installation
                </p>
              </div>

              <div className="bg-[#F7F7F5] p-6">
                <p className="text-xs uppercase tracking-widest text-gray-500 mb-3">
                  Main Deliverable
                </p>
                <p className="text-black font-semibold">
                  392,000L steel water tank
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Gallery */}
      <section className="px-6 md:px-12 lg:px-20 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
          <div>
            <p className="text-[#83A52F] text-xs font-bold tracking-[0.25em] uppercase mb-4">
              Project Photography
            </p>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-black">
              The Installation
            </h2>
          </div>

          <p className="text-gray-500 text-sm leading-7 max-w-sm">
            A closer look at the project will be added here as approved
            installation and completion photographs become available.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="relative aspect-[4/3] bg-[#E5E6E0]">
            <Image
              src="/images/projects/borno-tank/installation-1.jpg"
              alt="Borno State Braithwaite tank installation"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          <div className="relative aspect-[4/3] bg-[#E5E6E0]">
            <Image
              src="/images/projects/borno-tank/installation-2.jpg"
              alt="Borno State water tank project installation detail"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-[#83A52F] px-6 md:px-12 lg:px-20 py-20">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-black/60 mb-5">
            Have a Similar Project?
          </p>

          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-black leading-tight">
            Let&apos;s discuss your next engineering project.
          </h2>

          <Link
            href="/contact"
            className="inline-flex items-center gap-3 mt-9 bg-black text-white px-7 py-4 text-sm font-semibold hover:bg-white hover:text-black transition-colors"
          >
            Contact Our Team
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
