
export default function About() {
  const values = [
    {
      number: "01",
      title: "Integrity",
      description: "We uphold the highest standards in all our dealings.",
    },
    {
      number: "02",
      title: "Excellence",
      description: "Delivering top-tier solutions every time.",
    },
    {
      number: "03",
      title: "Innovation",
      description: "Constantly evolving to meet the needs of our clients.",
    },
    {
      number: "04",
      title: "Safety",
      description: "Prioritizing safety in all our projects.",
    },
  ];

  return (
    <section id="about" className="bg-[#F7F7F5] px-6 py-24 md:px-12 lg:px-20 lg:py-32">
      <div className="mx-auto max-w-7xl">

        {/* Section introduction */}
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#83A52F]">
              About Comercio
            </p>

            <h2 className="max-w-xl text-4xl font-bold leading-[1.12] tracking-tight text-[#111111] md:text-5xl lg:text-6xl">
              Engineering solutions.
              <span className="text-[#83A52F]"> Building confidence.</span>
            </h2>
          </div>

          <div className="flex flex-col justify-end">
            <p className="text-base leading-8 text-gray-600 md:text-lg">
              Comercio International Limited is a proudly Nigerian
              engineering company specializing in the sales and
              installation of water tanks, fire pumps, and safety systems.
              We are committed to quality, safety, and innovation,
              serving homes, businesses, and industries across Nigeria.
            </p>

            <div className="mt-8 h-px w-full bg-black/10" />

            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
              Nigerian Engineering Company
            </p>
          </div>
        </div>

        {/* Mission and Vision */}
        <div className="mt-20 grid gap-5 md:grid-cols-2">
          <div className="bg-[#080808] p-8 text-white md:p-10">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#83A52F]">
              01 / Our Mission
            </span>

            <h3 className="mt-8 text-2xl font-semibold md:text-3xl">
              What drives us
            </h3>

            <p className="mt-5 max-w-md leading-8 text-white/65">
              Providing water tanks, fire pumps and safety systems
              that meet local and international standards at
              excellent quality.
            </p>
          </div>

          <div className="bg-[#83A52F] p-8 text-[#080808] md:p-10">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-black/60">
              02 / Our Vision
            </span>

            <h3 className="mt-8 text-2xl font-semibold md:text-3xl">
              Where we&apos;re going
            </h3>

            <p className="mt-5 max-w-md leading-8 text-black/75">
              To provide world class water tanks, fire pumps and
              safety systems.
            </p>
          </div>
        </div>

        {/* Core values */}
        <div className="mt-24">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#83A52F]">
                What defines us
              </p>

              <h3 className="text-3xl font-bold tracking-tight text-[#111111] md:text-4xl">
                Our Core Values
              </h3>
            </div>

            <p className="max-w-sm text-sm leading-7 text-gray-500">
              The principles behind every solution we design,
              supply, install and support.
            </p>
          </div>

          <div className="grid border-t border-black/10 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div
                key={value.number}
                className="border-b border-black/10 py-8 sm:px-6 sm:first:pl-0 lg:border-b-0 lg:border-r lg:last:border-r-0"
              >
                <span className="text-xs font-semibold tracking-widest text-[#83A52F]">
                  {value.number}
                </span>

                <h4 className="mt-5 text-xl font-bold text-[#111111]">
                  {value.title}
                </h4>

                <p className="mt-3 max-w-xs text-sm leading-7 text-gray-500">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
