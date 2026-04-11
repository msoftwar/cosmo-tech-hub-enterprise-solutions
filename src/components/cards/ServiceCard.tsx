import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  features?: string[];
  className?: string;
}

export function ServiceCard({
  icon: Icon,
  title,
  description,
  features,
  className,
}: ServiceCardProps) {
  return (
    <div
      className={cn(
        "group relative p-6 md:p-8 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm transition-all duration-500 hover:border-accent/40 hover:bg-white/[0.06] overflow-hidden",
        className
      )}
    >
      {/* Animated gradient top border */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-accent/10 to-transparent rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Glow effect */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-accent/10 rounded-full blur-3xl opacity-0 group-hover:opacity-60 transition-opacity duration-700" />
      
      <div className="relative z-10">
        {/* Icon with ring effect */}
        <div className="relative w-14 h-14 mb-6">
          <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-brand-cyan to-brand-purple opacity-20 blur-md group-hover:opacity-40 transition-opacity duration-500" />
          <div className="relative w-14 h-14 rounded-xl bg-gradient-to-br from-brand-cyan to-brand-purple flex items-center justify-center shadow-lg shadow-accent/20 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
            <Icon className="h-7 w-7 text-white" />
          </div>
        </div>

        <h3 className="text-xl md:text-2xl font-heading font-bold mb-3 text-white group-hover:text-accent transition-colors duration-300">
          {title}
        </h3>
        <p className="text-white/60 leading-relaxed text-sm">{description}</p>
        {features && features.length > 0 && (
          <ul className="mt-6 space-y-2.5">
            {features.map((feature, index) => (
              <li
                key={index}
                className="flex items-center gap-3 text-sm text-white/50 group-hover:text-white/70 transition-colors duration-300"
              >
                <span className="w-1 h-1 rounded-full bg-accent shrink-0" />
                {feature}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
