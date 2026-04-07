"use client";

type ToggleProps = {
  enabled: string;
  onChange: (value: string) => void;
};

const Toggle = ({ enabled, onChange }: ToggleProps) => {
  return (
    <div className="flex gap-6">
      
      {/* Develop */}
      <button
        onClick={() => onChange("Develop")}
        className={`px-6 py-3 rounded-full transition-all duration-300 ease-in-out transform ${
          enabled === "Develop"
            ? "bg-[#E5A9BF] text-black scale-105 shadow-lg shadow-pink-500/20"
            : "bg-[#372D36] text-[#FDD6DD] hover:scale-105"
        }`}
      >
        Develop
      </button>

      {/* Design */}
      <button
        onClick={() => onChange("Design")}
        className={`px-6 py-3 rounded-full transition-all duration-300 ease-in-out transform ${
          enabled === "Design"
            ? "bg-[#E5A9BF] text-black scale-105 shadow-lg "
            : "bg-[#372D36] text-[#FDD6DD]hover:scale-105"
        }`}
      >
        Design
      </button>

    </div>
  );
};

export default Toggle;