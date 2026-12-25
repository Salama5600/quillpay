import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

type RouterContextValue = {
  pathname: string;
  navigate: (href: string) => void;
};

const RouterContext = createContext<RouterContextValue>({
  pathname: "/",
  navigate: () => {},
});

function getScrollBehavior(): ScrollBehavior {
  if (typeof window === "undefined") return "auto";
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";
}

function scrollToAnchor(anchor: string, attempt = 0) {
  requestAnimationFrame(() => {
    const el = document.getElementById(anchor);
    if (el) {
      el.scrollIntoView({ behavior: getScrollBehavior(), block: "start" });
      return;
    }
    if (attempt < 10) {
      window.setTimeout(() => scrollToAnchor(anchor, attempt + 1), 50);
    }
  });
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== "undefined" ? window.location.pathname : "/"
  );

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = useCallback(
    (href: string) => {
      if (href.startsWith("mailto:") || href.startsWith("http")) {
        window.location.href = href;
        return;
      }

      const [rawPath, hash] = href.split("#");
      const targetPath = rawPath === "" ? pathname : rawPath || "/";

      if (targetPath !== window.location.pathname) {
        window.history.pushState({}, "", href);
        setPathname(targetPath);
        if (hash) {
          window.setTimeout(() => scrollToAnchor(hash), 60);
        } else {
          window.scrollTo({ top: 0, behavior: getScrollBehavior() });
        }
        return;
      }

      if (hash) {
        window.history.replaceState({}, "", `${targetPath}#${hash}`);
        scrollToAnchor(hash);
      } else {
        window.scrollTo({ top: 0, behavior: getScrollBehavior() });
      }
    },
    [pathname]
  );

  return (
    <RouterContext.Provider value={{ pathname, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}
