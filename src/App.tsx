import { useEffect } from "react";
import { MotionConfig } from "motion/react";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { StickyMobileCta } from "@/components/layout/sticky-mobile-cta";
import { SignupProvider } from "@/components/forms/signup-provider";
import { HomePage } from "@/pages/home-page";
import { PricingPage } from "@/pages/pricing-page";
import { PrivacyPage } from "@/pages/privacy-page";
import { TermsPage } from "@/pages/terms-page";
import { CookiesPage } from "@/pages/cookies-page";
import { NotFoundPage } from "@/pages/not-found-page";
import { RouterProvider, useRouter } from "@/lib/router";
import { applyPageMetadata, type SeoPageKey } from "@/lib/seo";

function resolveRouteKey(pathname: string): SeoPageKey {
  const normalized = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  switch (normalized) {
    case "/":
      return "home";
    case "/pricing":
      return "pricing";
    case "/privacy":
      return "privacy";
    case "/terms":
      return "terms";
    case "/cookies":
      return "cookies";
    default:
      return "not-found";
  }
}

function ActiveRoute() {
  const { pathname } = useRouter();
  const routeKey = resolveRouteKey(pathname);

  useEffect(() => {
    applyPageMetadata(routeKey);
  }, [routeKey]);

  switch (routeKey) {
    case "home":
      return <HomePage />;
    case "pricing":
      return <PricingPage />;
    case "privacy":
      return <PrivacyPage />;
    case "terms":
      return <TermsPage />;
    case "cookies":
      return <CookiesPage />;
    default:
      return <NotFoundPage />;
  }
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider>
        <SignupProvider>
          <div className="text-ink flex min-h-screen flex-col overflow-x-clip bg-white">
            <a
              href="#main-content"
              className="focus:bg-brand focus:ring-mint sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg focus:ring-2 focus:outline-none"
            >
              Skip to main content
            </a>
            <AnnouncementBar />
            <Navbar />

            <main id="main-content" className="flex-1 focus:outline-none">
              <ActiveRoute />
            </main>

            <Footer />
            <StickyMobileCta />
          </div>
        </SignupProvider>
      </RouterProvider>
    </MotionConfig>
  );
}
