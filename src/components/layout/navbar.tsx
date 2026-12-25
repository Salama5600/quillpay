import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { SignupTrigger } from "@/components/forms/signup-trigger";
import { NavbarShell } from "@/components/layout/navbar-shell";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { navLinks } from "@/data/navigation";
import { useRouter } from "@/lib/router";

export function Navbar() {
  const { pathname, navigate } = useRouter();

  return (
    <NavbarShell>
      <Container className="flex h-full items-center justify-between gap-2 sm:gap-4">
        <a
          href="/"
          onClick={(event) => {
            event.preventDefault();
            navigate("/");
          }}
          aria-label="Quillpay home"
          className="focus-visible:ring-brand shrink-0 rounded-lg focus-visible:ring-2 focus-visible:outline-none"
        >
          <Logo />
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-5 md:flex lg:gap-8"
        >
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(event) => {
                  event.preventDefault();
                  navigate(link.href);
                }}
                aria-current={isActive ? "page" : undefined}
                className="text-ink hover:text-brand focus-visible:ring-brand rounded-md text-[15px] font-medium whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:outline-none"
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <SignupTrigger
            source="header"
            variant="primary"
            size="sm"
            className="hidden sm:inline-flex"
          >
            Start Free Trial
          </SignupTrigger>
          <SignupTrigger
            source="header-mobile"
            variant="primary"
            size="sm"
            className="hidden h-9 px-3 text-xs min-[360px]:inline-flex min-[400px]:text-sm sm:hidden"
          >
            Start Free Trial
          </SignupTrigger>
          <MobileMenu />
        </div>
      </Container>
    </NavbarShell>
  );
}
