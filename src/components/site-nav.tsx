import { Link } from "@tanstack/react-router";
import { Sparkles, Volume2, VolumeX } from "lucide-react";
import { useEffect, useState } from "react";

import { isMuted, setMuted, sfx } from "@/lib/sound";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/simulate", label: "Simulate" },
  { to: "/compare", label: "Compare" },
  { to: "/gallery", label: "Gallery" },
  { to: "/challenges", label: "Challenges" },
] as const;

export function SiteNav() {
  const [mounted, setMounted] = useState(false);
  const [muted, setMutedState] = useState(true);
  useEffect(() => {
    setMutedState(isMuted());
    setMounted(true);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full">
      <div className="mx-auto mt-4 flex max-w-6xl items-center justify-between gap-4 px-4">
        <Link to="/" className="group flex items-center gap-2">
          <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-aurora glow">
            <Sparkles className="h-4 w-4 text-white" />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">
            Alternate<span className="text-gradient">Timeline</span>
          </span>
        </Link>

        <nav className="glass hidden items-center gap-1 px-2 py-1.5 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="rounded-lg px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
              activeProps={{ className: "rounded-lg px-3 py-1.5 text-sm text-foreground bg-white/10" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <button
          onClick={() => {
            const next = !muted;
            setMuted(next);
            setMutedState(next);
            if (!next) sfx.tick();
          }}
          aria-label={muted ? "Unmute ambient sound" : "Mute ambient sound"}
          className="glass grid h-10 w-10 place-items-center transition-transform hover:scale-105"
        >
          {!mounted || muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>
      </div>

      <nav className="mx-auto mt-2 flex max-w-6xl gap-1 overflow-x-auto px-4 pb-2 md:hidden">
        {NAV.map((n) => (
          <Link
            key={n.to}
            to={n.to}
            className="glass whitespace-nowrap rounded-lg px-3 py-1.5 text-xs text-muted-foreground"
            activeProps={{ className: "glass whitespace-nowrap rounded-lg px-3 py-1.5 text-xs text-foreground bg-white/10" }}
            activeOptions={{ exact: n.to === "/" }}
          >
            {n.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
