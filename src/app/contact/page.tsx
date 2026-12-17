
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  Clock,
} from "lucide-react";

const contactDetails = [
  {
    icon: Phone,
    title: "Sales Enquiries",
    value: "+234 (811) 144-1242",
    href: "tel:+2348111441242",
  },
  {
    icon: Phone,
    title: "Technical Support",
    value: "+234 (708) 998 4214",
    href: "tel:+2347089984214",
  },
  {
    icon: Mail,
    title: "Email Address",
    value: "info@comerciointl.com",
    href: "mailto:info@comerciointl.com",
  },
  {
    icon: Mail,
    title: "Email Address",
    value: " comerciointernationalltd@gmail.com",
    href: "mailto: comerciointernationalltd@gmail.com",
  },
  {
    icon: MapPin,
    title: "Our Office",
    value:
      "10 Kayode Odunaro Close, Journalist Estate Phase 2, Arepo, Ogun State, Nigeria",
    href: "https://www.google.com/maps/search/?api=1&query=10+Kayode+Odunaro+Close+Arepo+Ogun+State+Nigeria",
  },
];

export default function ContactPage() {
  return (
    <main className="bg-[#F7F7F5] text-[#080808]">
      <Navbar />

      {/* HERO */}
      <section className="bg-[#080808] text-white py-28 md:py-36">
        <div className="w-[90%] max-w-[1300px] mx-auto">
          <p className="text-[#83A52F] text-xs font-bold tracking-[0.3em] uppercase mb-6">
            Get In Touch
          </p>

          <h1 className="text-5xl md:text-7xl font-semibold tracking-tight max-w-4xl leading-[1.05]">
            Let&apos;s build something{" "}
            <span className="text-[#83A52F]">that works.</span>
          </h1>

          <p className="text-white/60 text-base md:text-lg max-w-2xl mt-8 leading-8">
            Whether you need a water storage solution, fire protection system
            or technical assistance, our team is ready to hear from you.
          </p>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="py-20 md:py-28">
        <div className="w-[90%] max-w-[1300px] mx-auto grid lg:grid-cols-[0.85fr_1.15fr] gap-16 lg:gap-24">

          {/* CONTACT INFORMATION */}
          <div>
            <p className="text-[#83A52F] text-xs font-bold tracking-[0.25em] uppercase mb-5">
              Contact Information
            </p>

            <h2 className="text-3xl md:text-4xl font-semibold leading-tight mb-6">
              We&apos;d be glad to hear from you.
            </h2>

            <p className="text-black/55 leading-8 mb-12">
              Reach out to discuss a project, request a quotation or speak
              with our team about our engineering services.
            </p>

            <div className="space-y-8">
              {contactDetails.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex gap-5 items-start">
                    <div className="w-12 h-12 bg-[#83A52F]/10 flex items-center justify-center text-[#83A52F] shrink-0">
                      <Icon size={21} strokeWidth={1.6} />
                    </div>

                    <div>
                      <h3 className="text-sm font-bold mb-2">
                        {item.title}
                      </h3>

                      <a
                        href={item.href}
                        target={
                          item.title === "Our Office" ? "_blank" : undefined
                        }
                        rel={
                          item.title === "Our Office"
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="text-sm text-black/55 leading-7 hover:text-[#83A52F] transition-colors"
                      >
                        {item.value}
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="border-t border-black/10 mt-12 pt-8 flex gap-4 items-start">
              <Clock size={21} className="text-[#83A52F] shrink-0" />

              <div>
                <h3 className="text-sm font-bold mb-2">Business Hours</h3>
                <p className="text-sm text-black/55">
                  Monday – Friday
                  <br />
                  8:00 AM – 5:00 PM
                </p>
              </div>
            </div>
          </div>

          {/* INQUIRY FORM */}
          <div className="bg-white p-7 md:p-12 shadow-sm">
            <p className="text-[#83A52F] text-xs font-bold tracking-[0.25em] uppercase mb-4">
              Send An Enquiry
            </p>

            <h2 className="text-3xl font-semibold mb-3">
              Tell us about your project.
            </h2>

            <p className="text-sm text-black/50 leading-7 mb-9">
              Complete the form below and our team can follow up with you.
            </p>

            <form
              action="mailto:info@comerciointl.com"
              method="post"
              encType="text/plain"
              className="space-y-6"
            >
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-bold mb-3"
                  >
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="Name"
                    type="text"
                    placeholder="Your full name"
                    required
                    className="w-full bg-[#F7F7F5] border border-black/10 px-4 py-4 text-sm outline-none focus:border-[#83A52F] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-bold mb-3"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="Email"
                    type="email"
                    placeholder="you@example.com"
                    required
                    className="w-full bg-[#F7F7F5] border border-black/10 px-4 py-4 text-sm outline-none focus:border-[#83A52F] transition-colors"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-bold mb-3"
                  >
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="Phone"
                    type="tel"
                    placeholder="+234..."
                    className="w-full bg-[#F7F7F5] border border-black/10 px-4 py-4 text-sm outline-none focus:border-[#83A52F] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-xs font-bold mb-3"
                  >
                    Subject
                  </label>
                  <select
                    id="subject"
                    name="Subject"
                    required
                    defaultValue=""
                    className="w-full bg-[#F7F7F5] border border-black/10 px-4 py-4 text-sm outline-none focus:border-[#83A52F] transition-colors"
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    <option>Water Tank Solutions</option>
                    <option>Fire Pump Systems</option>
                    <option>Fire & Safety Systems</option>
                    <option>Maintenance & Support</option>
                    <option>Other Enquiry</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-bold mb-3"
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="Message"
                  rows={6}
                  placeholder="Tell us a little about what you need..."
                  required
                  className="w-full bg-[#F7F7F5] border border-black/10 px-4 py-4 text-sm outline-none focus:border-[#83A52F] transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 bg-[#83A52F] text-[#080808] px-7 py-5 text-xs font-bold uppercase tracking-wider hover:bg-[#080808] hover:text-white transition-colors"
              >
                Send Enquiry <ArrowUpRight size={16} />
              </button>

              <p className="text-xs text-black/40 leading-6">
                Submitting this form uses your device&apos;s configured email
                application. We&apos;ll connect a proper online submission service
                before the website goes live.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-[#080808] text-white py-20">
        <div className="w-[90%] max-w-[1300px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <p className="text-[#83A52F] text-xs font-bold tracking-[0.25em] uppercase mb-4">
              Comercio International Limited
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold">
              Engineering with confidence.
            </h2>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-3 border border-white/30 px-7 py-4 text-xs font-bold uppercase tracking-wider hover:bg-[#83A52F] hover:border-[#83A52F] hover:text-[#080808] transition-colors"
          >
            Explore Our Services <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
