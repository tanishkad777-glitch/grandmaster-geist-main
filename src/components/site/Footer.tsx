export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-white/5">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-[color:var(--glow)] text-primary-foreground font-display font-bold text-sm glow-ring animate-[glow-pulse_4s_ease-in-out_infinite]">
                321
              </span>
              <span className="font-display text-lg font-semibold">
                Chess <span className="text-primary">Academy</span>
              </span>
            </div>
            <p className="mt-5 max-w-md text-sm text-muted-foreground leading-relaxed">
              A futuristic chess training experience built on 12+ years of
              FIDE-rated coaching. From first move to championship podium.
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold">Explore</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {["About", "Services", "Why Us", "Gallery", "Contact"].map((l) => (
                <li key={l}>
                  <a
                    href={`#${l.toLowerCase().replace(" ", "")}`}
                    className="hover:text-primary transition-colors"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold">Reach Us</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>Sadashiv Peth, Satara</li>
              <li>Maharashtra 415002</li>
              <li>
                <a href="tel:08087030053" className="hover:text-primary">
                  +91 80870 30053
                </a>
              </li>
            </ul>
          </div>

            <div>
              <h4 className="font-display text-sm font-semibold">Connect With Us</h4>

              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                <li>
                  <a
                    href="https://www.youtube.com/@321chess"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                  >
                    ▶ YouTube
                  </a>
                </li>

                <li>
                  <a
                    href="https://facebook.com/321chess"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                  >
                    Facebook
                  </a>
                </li>

                <li>
                  <a
                    href="https://lichess.org/@/prnv321"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                  >
                    Lichess Profile
                  </a>
                </li>

                <li>
                  <a
                    href="https://lichess.org/team/321chess-club"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                  >
                    Lichess Club
                  </a>
                </li>
              </ul>
            </div>

        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/5 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} 321 Chess Academy. All rights reserved.</p>
          <p className="font-mono tracking-wider">CRAFTED FOR FUTURE CHAMPIONS</p>
        </div>
      </div>
    </footer>
  );
}
