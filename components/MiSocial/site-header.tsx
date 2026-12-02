import Image from 'next/image'
import Link from 'next/link'

const links = [
  { href: '#owners', label: 'For owners & GMs' },
  { href: '#chains', label: 'For hotel groups' },
  { href: '#features', label: 'Features' },
  { href: '#how', label: 'How it works' },
  { href: '#experience', label: 'Our experience' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/90 shadow-[0_1px_0_rgba(17,17,17,0.02),0_8px_24px_-20px_rgba(17,17,17,0.3)] backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 md:px-8">
        <Link href="/" className="flex items-center" aria-label="MI SOCIAL home">
          <Image
            src="/mi-social/logo.png"
            alt="MI SOCIAL"
            width={1104}
            height={287}
            priority
            className="h-9 w-auto"
          />
        </Link>
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-sm font-medium text-muted-foreground">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="relative py-1 transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform hover:text-foreground hover:after:scale-x-100">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href="#demo"
          className="inline-flex h-10 items-center rounded-[0.75rem] bg-primary px-4 text-sm font-semibold text-primary-foreground transition duration-200 hover:bg-primary-hover shadow-[0_8px_20px_-8px_rgba(223,16,40,0.55)] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-0 active:scale-[0.98]"
        >
          Book a demo
        </a>
      </div>
    </header>
  )
}
