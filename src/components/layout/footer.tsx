import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { footerLegalLinks, footerProductLinks } from "@/data/navigation";
import { site } from "@/data/site";
import { useRouter } from "@/lib/router";

export function Footer() {
  const { navigate } = useRouter();

  return (
    <footer className="bg-ink text-white">
      <Container className="pt-14 pb-[max(4rem,calc(3rem+env(safe-area-inset-bottom)))] sm:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <a
              href="/"
              onClick={(event) => {
                event.preventDefault();
                navigate("/");
              }}
              aria-label="Quillpay home"
              className="focus-visible:ring-mint inline-block rounded-lg focus-visible:ring-2 focus-visible:outline-none"
            >
              <Logo tone="light" />
            </a>
            <p className="mt-4 max-w-[240px] text-sm leading-6 text-[#C9CBF5]">
              Invoicing and payments for freelancers.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-sm font-bold tracking-wide text-white">
              Product
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {footerProductLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(event) => {
                      event.preventDefault();
                      navigate(link.href);
                    }}
                    className="focus-visible:ring-mint rounded text-[#C9CBF5] transition-colors hover:text-white focus-visible:ring-2 focus-visible:outline-none"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-sm font-bold tracking-wide text-white">
              Legal
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {footerLegalLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(event) => {
                      event.preventDefault();
                      navigate(link.href);
                    }}
                    className="focus-visible:ring-mint rounded text-[#C9CBF5] transition-colors hover:text-white focus-visible:ring-2 focus-visible:outline-none"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <h2 className="font-heading text-sm font-bold tracking-wide text-white">
              Contact
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#C9CBF5]">
              <li>
                <a
                  href={`mailto:${site.email.general}`}
                  className="focus-visible:ring-mint rounded break-words transition-colors hover:text-white focus-visible:ring-2 focus-visible:outline-none"
                >
                  {site.email.general}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email.support}`}
                  className="focus-visible:ring-mint rounded break-words transition-colors hover:text-white focus-visible:ring-2 focus-visible:outline-none"
                >
                  {site.email.support}
                </a>
              </li>
              <li className="leading-6">{site.address}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-8 text-xs text-[#C9CBF5] sm:flex-row sm:items-center sm:justify-between">
          <p>{site.copyright}</p>
          <p>{site.conceptDisclaimer}</p>
        </div>
      </Container>
    </footer>
  );
}
