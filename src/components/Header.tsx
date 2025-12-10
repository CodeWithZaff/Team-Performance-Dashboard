import { useClock } from "../hooks/useClock";
import logo from "../assets/clini_logo.png";

export default function Header() {
  const time = useClock();

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-slate-900/40 backdrop-blur-xl">
      
      <img
        src={logo}
        alt="Logo"
        className="w-14 h-14 object-contain"
      />

      <div className="text-right">
        <p className="font-semibold">{time.toLocaleTimeString("en-IN")}</p>
        <p className="text-xs text-slate-400">
          {time.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
        </p>
      </div>
    </header>
  );
}
