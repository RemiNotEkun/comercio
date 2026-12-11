
import { ArrowUpRight, ShieldCheck, MapPin, Headset, Award } from "lucide-react";

const strengths = [
  {
    number: "01",
    title: "Reliability",
    description:
      "We deliver dependable water storage and fire safety solutions, with quality and performance at the centre of every project.",
    icon: Award,
  },
  {
    number: "02",
    title: "Nationwide Coverage",
    description:
      "Our services extend across Nigeria, helping clients access professional engineering solutions wherever their projects are located.",
    icon: MapPin,
  },
  {
    number: "03",
    title: "Safety First",
    description:
      "We approach every fire protection and safety installation with care, technical attention and a commitment to protecting lives and property.",
    icon: ShieldCheck,
  },
  {
    number: "04",
    title: "After-Sales Support",
    description:
      "Our relationship with clients continues beyond installation through maintenance, support and practical guidance.",
    icon: Headset,
  },
];

const statistics = [
  { value: "10+", label: "Years of Experience" },
  { value: "50+", label: "Projects Completed" },
  { value: "50+", label: "Happy Clients" },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-[#080808] px-6 py-24 text-white md:px-12 lg:px-20 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#83A52F]">
              The Comercio Difference
            </p>

            <h2 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
              Engineering Trust.
              <span className="text-[#83A52F]"> Delivering Confidence.</span>
            </h2>
          </div>

          <p className="max-w-lg text-base leading-8 text-white/55">
            Choosing the right engineering partner matters. At Comercio
            International Limited, we combine dependable products, technical
            expertise and responsive support to deliver solutions our clients
            can rely on.
          </p>
        </div>

        {/* Statistics */}
        <div className="mt-16 grid grid-cols-1 border-y border-white/15 sm:grid-cols-3">
          {statistics.map((stat, index) => (
            <div
              key={stat.label}
              className={`py-9 sm:px-8 ${
                index !== 0 ? "sm:border-l sm:border-white/15" : ""
              }`}
            >
              <p className="text-5xl font-bold tracking-tight text-[#83A52F] md:text-6xl">
                {stat.value}
              </p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Strengths */}
        <div className="mt-16 grid gap-0 md:grid-cols-2">
          {strengths.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.number}
                className="group border-b border-white/15 py-9 transition-colors duration-300 hover:bg-white/[0.03] md:px-7"
              >
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-semibold tracking-widest text-[#83A52F]">
                        {item.number}
                      </span>
                      <Icon size={21} className="text-[#83A52F]" />
                    </div>

                    <h3 className="mt-6 text-2xl font-bold">
                      {item.title}
                    </h3>

                    <p className="mt-4 max-w-md text-sm leading-7 text-white/50">
                      {item.description}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={21}
                    className="shrink-0 text-white/30 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#83A52F]"
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
