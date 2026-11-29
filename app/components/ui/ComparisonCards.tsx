import { Check, X } from "./Badge";

interface CardProps {
  leftTitle: string;
  leftDescription: string;
  rightTitle: string;
  rightDescription: string;
  index?: number;
}

export default function ComparisonCards({
  leftTitle,
  leftDescription,
  rightTitle,
  rightDescription,
  index = 0,
}: CardProps) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-neutral-800 bg-gradient-to-br from-neutral-900 to-neutral-950 p-6 md:p-10 shadow-2xl shadow-black/60">
      <span className="absolute right-6 top-4 text-6xl md:text-7xl font-bold text-neutral-800/70 select-none">
        0{index + 1}
      </span>
      <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-10">
        <div>
          <h3 className="text-base md:text-xl font-semibold flex items-center gap-3">
            <Check />
            {leftTitle}
          </h3>
          <p className="mt-3 text-sm md:text-base text-neutral-300 leading-relaxed">{leftDescription}</p>
        </div>
        <div className="sm:border-l border-t sm:border-t-0 border-neutral-800 pt-6 sm:pt-0 sm:pl-10">
          <h3 className="text-base md:text-xl font-semibold flex items-center gap-3 text-neutral-400">
            <X />
            {rightTitle}
          </h3>
          <p className="mt-3 text-sm md:text-base text-neutral-500 leading-relaxed">{rightDescription}</p>
        </div>
      </div>
    </div>
  );
}
