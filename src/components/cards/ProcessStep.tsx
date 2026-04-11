import { cn } from "@/lib/utils";

interface ProcessStepProps {
  number: string;
  title: string;
  description: string;
  isLast?: boolean;
  className?: string;
}

export function ProcessStep({
  number,
  title,
  description,
  isLast,
  className,
}: ProcessStepProps) {
  return (
    <div className={cn("relative", !isLast && "pb-12", className)}>
      {/* Connecting line with gradient */}
      {!isLast && (
        <div className="absolute left-6 top-14 bottom-0 w-px bg-gradient-to-b from-accent/40 via-brand-purple/30 to-transparent" />
      )}

      <div className="flex gap-6 group">
        {/* Number circle with glow */}
        <div className="relative shrink-0">
          <div className="absolute inset-0 w-12 h-12 rounded-full bg-accent/20 blur-md group-hover:bg-accent/40 transition-all duration-500" />
          <div className="relative w-12 h-12 rounded-full bg-gradient-to-br from-brand-cyan to-brand-purple flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-accent/30 group-hover:scale-110 transition-transform duration-300">
            {number}
          </div>
        </div>

        {/* Content card */}
        <div className="flex-1 p-5 rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur-sm group-hover:border-accent/30 group-hover:bg-white/[0.06] transition-all duration-500">
          <h4 className="font-heading font-bold text-lg text-white mb-2 group-hover:text-accent transition-colors duration-300">{title}</h4>
          <p className="text-white/50 leading-relaxed text-sm">{description}</p>
        </div>
      </div>
    </div>
  );
}
