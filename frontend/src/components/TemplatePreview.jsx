

const previewStyles = {
  Restaurant: {
    background: "#F8F1E7",
    accent: "#B88746",
    text: "#38251C",
    title: "THE GOLDEN TABLE",
    subtitle: "A Taste Worth Remembering.",
    image: "photo-1517248135467-4c7edcad34c4",
    label: "FINE DINING",
    sections: ["OUR STORY", "SIGNATURE MENU", "RESERVATIONS"],
  },

  "E-commerce": {
    background: "#F4F0E9",
    accent: "#222222",
    text: "#222222",
    title: "MODERN GOODS",
    subtitle: "Everyday essentials, thoughtfully designed.",
    image: "photo-1490481651871-ab68de25d43d",
    label: "NEW COLLECTION",
    sections: ["NEW ARRIVALS", "BEST SELLERS", "COLLECTION"],
  },

  Portfolio: {
    background: "#FFFFFF",
    accent: "#2855D9",
    text: "#20243A",
    title: "Alex Morgan.",
    subtitle: "Creative Developer & Digital Designer",
    image: "photo-1498050108023-c5249f4df085",
    label: "AVAILABLE FOR PROJECTS",
    sections: ["ABOUT ME", "SELECTED WORK", "LET'S CONNECT"],
  },

  Business: {
    background: "#0B1B32",
    accent: "#00C8F0",
    text: "#FFFFFF",
    title: "NEXORA",
    subtitle: "Building smarter solutions for tomorrow.",
    image: "photo-1497366754035-f200968a6e72",
    label: "BUSINESS SOLUTIONS",
    sections: ["OUR SERVICES", "ABOUT US", "CONTACT"],
  },

  Education: {
    background: "#EFF5FF",
    accent: "#4F8FF7",
    text: "#123B78",
    title: "EDUVISTA",
    subtitle: "Learn Today. Lead Tomorrow.",
    image: "photo-1562774053-701939374585",
    label: "LEARNING STARTS HERE",
    sections: ["COURSES", "INSTRUCTORS", "STUDENT LIFE"],
  },

  Healthcare: {
    background: "#F0FDFA",
    accent: "#0F766E",
    text: "#134E4A",
    title: "VITALCARE",
    subtitle: "Care that puts you first.",
    image: "photo-1576091160399-112ba8d25d1d",
    label: "YOUR HEALTH MATTERS",
    sections: ["SPECIALISTS", "TREATMENTS", "APPOINTMENTS"],
  },

  "Real Estate": {
    background: "#F8F5EF",
    accent: "#174D3C",
    text: "#263B32",
    title: "HAVEN PROPERTIES",
    subtitle: "Find a place that feels like home.",
    image: "photo-1600596542815-ffad4c1539a9",
    label: "EXCLUSIVE PROPERTIES",
    sections: ["PROPERTIES", "LOCATIONS", "OUR STORY"],
  },

  Travel: {
    background: "#F0F9FF",
    accent: "#FF8066",
    text: "#123047",
    title: "WANDERLUST",
    subtitle: "The world is waiting for you.",
    image: "photo-1501785888041-af3ef285b470",
    label: "EXPLORE THE WORLD",
    sections: ["DESTINATIONS", "EXPERIENCES", "TRIPS"],
  },

  Fitness: {
    background: "#101010",
    accent: "#C6FF00",
    text: "#FFFFFF",
    title: "FITFORGE",
    subtitle: "Train Hard. Stay Relentless.",
    image: "photo-1534438327276-14e5300c3a48",
    label: "NO EXCUSES. JUST RESULTS.",
    sections: ["WORKOUTS", "TRAINERS", "MEMBERSHIP"],
  },

  Events: {
    background: "#FAF5F0",
    accent: "#B97883",
    text: "#49232F",
    title: "EVERAFTER",
    subtitle: "Moments Worth Remembering.",
    image: "photo-1519225421980-715cb0215aed",
    label: "EVENT PLANNING",
    sections: ["CELEBRATIONS", "GALLERY", "PACKAGES"],
  },

  Photography: {
    background: "#080808",
    accent: "#888888",
    text: "#FFFFFF",
    title: "LENS & LIGHT",
    subtitle: "Stories Through Light.",
    image: "photo-1470770841072-f978cf4d019e",
    label: "VISUAL STORIES",
    sections: ["PORTRAITS", "LANDSCAPES", "PROJECTS"],
  },

  "Non-profit": {
    background: "#FAF7EF",
    accent: "#E88745",
    text: "#294735",
    title: "HOPE FOUNDATION",
    subtitle: "Building a Better Tomorrow, Together.",
    image: "photo-1488521787991-ed7bbaae773c",
    label: "TOGETHER WE CAN",
    sections: ["OUR CAUSES", "OUR IMPACT", "GET INVOLVED"],
  },
};

export default function TemplatePreview({ category }) {
  const design = previewStyles[category] || previewStyles.Business;

  const imageUrl = `https://images.unsplash.com/${design.image}?auto=format&fit=crop&w=700&q=80`;

  const isDark = [
    "Business",
    "Fitness",
    "Photography",
  ].includes(category);

  const isSplit = [
    "Portfolio",
    "Business",
    "Education",
    "Healthcare",
    "Real Estate",
    "Non-profit",
  ].includes(category);

  return (
    <div
      className="relative h-64 overflow-hidden rounded-xl border border-white/10 shadow-xl"
      style={{
        backgroundColor: design.background,
        color: design.text,
      }}
    >
      {/* Browser bar */}
      <div className="flex h-7 items-center gap-1.5 border-b border-gray-400/20 px-3">
        <span className="h-2 w-2 rounded-full bg-red-400" />
        <span className="h-2 w-2 rounded-full bg-yellow-400" />
        <span className="h-2 w-2 rounded-full bg-green-400" />
        <div className="ml-3 h-2.5 w-2/5 rounded-full bg-gray-400/20" />
      </div>

      {/* Website navigation */}
      <div className="flex h-10 items-center justify-between border-b border-gray-400/20 px-4">
        <span
          className="text-[10px] font-black tracking-widest"
          style={{ color: design.accent }}
        >
          {design.title}
        </span>

        <div className="flex items-center gap-3">
          {["HOME", "ABOUT", "CONTACT"].map((item) => (
            <span
              key={item}
              className="hidden text-[6px] font-semibold tracking-wider opacity-60 sm:block"
            >
              {item}
            </span>
          ))}

          <span
            className="rounded-sm px-2 py-1 text-[6px] font-bold"
            style={{
              backgroundColor: design.accent,
              color: isDark ? "#101010" : "#FFFFFF",
            }}
          >
            EXPLORE
          </span>
        </div>
      </div>

      {/* Main website preview */}
      <div className="relative h-[181px] overflow-hidden px-4 py-3">

        {/* Split layout */}
        {isSplit ? (
          <div className="flex h-full items-center gap-3">
            <div className="w-1/2">
              <span
                className="text-[7px] font-bold tracking-[2px]"
                style={{ color: design.accent }}
              >
                {design.label}
              </span>

              <h3 className="mt-2 text-xl font-black leading-tight">
                {design.title}
              </h3>

              <p className="mt-2 max-w-[180px] text-[8px] leading-relaxed opacity-70">
                {design.subtitle}
              </p>

              <div
                className="mt-3 inline-block rounded-sm px-3 py-2 text-[7px] font-bold"
                style={{
                  backgroundColor: design.accent,
                  color: isDark ? "#101010" : "#FFFFFF",
                }}
              >
                DISCOVER MORE
              </div>
            </div>

            <div className="relative h-full w-1/2 overflow-hidden rounded-lg">
              <img
                src={imageUrl}
                alt={`${category} website preview`}
                className="h-full w-full object-cover"
              />

              {category === "Business" && (
                <div className="absolute inset-0 bg-blue-950/20" />
              )}

              {category === "Photography" && (
                <div className="absolute inset-0 bg-black/20" />
              )}
            </div>
          </div>
        ) : (
          <div className="relative h-full overflow-hidden rounded-lg">
            <img
              src={imageUrl}
              alt={`${category} website preview`}
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div
              className="absolute inset-0"
              style={{
                background:
                  category === "Fitness"
                    ? "linear-gradient(90deg, rgba(0,0,0,0.9), rgba(0,0,0,0.15))"
                    : category === "Photography"
                    ? "linear-gradient(90deg, rgba(0,0,0,0.65), rgba(0,0,0,0.1))"
                    : "linear-gradient(90deg, rgba(0,0,0,0.65), rgba(0,0,0,0.05))",
              }}
            />

            <div className="relative z-10 flex h-full flex-col justify-center px-4">
              <span
                className="text-[7px] font-bold tracking-[2px]"
                style={{ color: design.accent }}
              >
                {design.label}
              </span>

              <h3 className="mt-2 max-w-[220px] text-2xl font-black leading-tight text-white">
                {design.title}
              </h3>

              <p className="mt-2 max-w-[180px] text-[9px] leading-relaxed text-white/80">
                {design.subtitle}
              </p>

              <div
                className="mt-3 w-fit rounded-sm px-3 py-2 text-[7px] font-bold"
                style={{
                  backgroundColor: design.accent,
                  color: category === "Fitness" ? "#101010" : "#FFFFFF",
                }}
              >
                EXPLORE NOW
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom website sections */}
      <div
        className="flex h-8 items-center justify-between gap-1 border-t border-gray-400/20 px-3"
      >
        {design.sections.map((section) => (
          <span
            key={section}
            className="truncate text-[6px] font-bold tracking-wide opacity-70"
          >
            {section}
          </span>
        ))}
      </div>
    </div>
  );
}