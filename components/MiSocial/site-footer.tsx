import Image from 'next/image'

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-14 md:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="flex flex-col gap-2">
            <h2 className="text-balance text-2xl font-extrabold md:text-3xl">Your next month starts here.</h2>
            <p className="text-ink-muted">A clearer plan. Content that feels like your hotel.</p>
          </div>
          <a
            href="#demo"
            className="inline-flex h-12 items-center rounded-[0.75rem] bg-primary px-6 font-semibold text-primary-foreground transition duration-200 hover:bg-primary-hover shadow-[0_8px_20px_-8px_rgba(223,16,40,0.55)] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-0 active:scale-[0.98]"
          >
            Book a demo
          </a>
        </div>
        <div className="flex flex-col gap-6 border-t border-ink-foreground/15 pt-8 text-sm text-ink-muted md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <a
              href="#top"
              aria-label="mi social by Internet Moguls, back to top"
              className="flex shrink-0 items-center rounded-[0.75rem] bg-white px-3 py-2"
            >
              <Image
                src="/mi-social/logo.png"
                alt="mi social by Internet Moguls"
                width={1104}
                height={287}
                className="h-9 w-auto"
              />
            </a>
            <span>
              mi social by Hotel Moguls · Made by{' '}
              <a
                href="https://www.internetmoguls.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-ink-foreground hover:underline"
              >
                Internet Moguls
              </a>
            </span>
          </div>
          <address className="not-italic">New Delhi · Goa · Vancouver</address>
          <p>© 2026 Hotel Moguls. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
