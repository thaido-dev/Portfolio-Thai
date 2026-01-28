function CircularStat({ percentage, label }) {
  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-32 h-32">
        <svg className="transform -rotate-90 w-32 h-32">
          <circle
            cx="64"
            cy="64"
            r="45"
            stroke="#1f2937"
            strokeWidth="8"
            fill="none"
          />
          <circle
            cx="64"
            cy="64"
            r="45"
            stroke="#4ade80"
            strokeWidth="8"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-3xl font-bold text-white">{percentage}%</span>
        </div>
      </div>
      <p className="text-gray-400 mt-4 text-sm">{label}</p>
    </div>
  );
}

export function StatsSection() {
  return (
    <section className="px-8 py-20 bg-[#0d1b2e]">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12">
        <CircularStat percentage={89} label="Adobe Photoshop" />
        <CircularStat percentage={79} label="UI & UX Design" />
        <CircularStat percentage={67} label="Adobe XD Design" />
        <CircularStat percentage={88} label="Web Development" />
      </div>
    </section>
  );
}
