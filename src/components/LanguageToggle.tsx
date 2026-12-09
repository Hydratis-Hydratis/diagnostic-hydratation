import { currentLang, setLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const LanguageToggle = () => (
  <div className="absolute top-2 right-3 z-10 flex rounded-full border border-border/60 bg-background/80 text-[11px] font-medium overflow-hidden" role="group" aria-label="Language">
    {(["fr", "en"] as const).map((l) => (
      <button
        key={l}
        type="button"
        aria-pressed={currentLang === l}
        onClick={() => l !== currentLang && setLanguage(l)}
        className={cn("px-2 py-0.5 uppercase transition-colors", currentLang === l ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground")}
      >
        {l}
      </button>
    ))}
  </div>
);
