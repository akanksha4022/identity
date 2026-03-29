"use client"
type ToggleProps = {
    enabled: boolean,
    onChange:(value:boolean) => void;
}
const Toggle = ({enabled, onChange}: ToggleProps) => {
  return (
    <div className="flex gap-10">
        <button
            onClick={()=>onChange(!enabled)}
            className={`w-26 h-14 rounded-full px-6 py-3   ${enabled ? "bg-[#E5A9BF] text-black" : "bg-[#372D36] text-[#FDD6DD]"}`}
        >
            Develop
        </button>
        <button
            onClick={()=>onChange(!enabled)}
            className={`w-26 h-14 rounded-full px-6 py-3  ${enabled ? "bg-[#372D36] text-[#FDD6DD]" : " bg-[#E5A9BF] text-black"}`}
        >
            Design
        </button>
    </div>
  )
}

export default Toggle
