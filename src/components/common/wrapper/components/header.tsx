import { SiteIcon } from "../icon";

import { useIsMobile } from "@/hooks/useMediaQuery";
import { lazy } from "react";
import { Link } from "react-router-dom";

const DesktopNav = lazy(() => import("./navbar/bar"));
const MobileNav = lazy(() => import("./navbar/drawer"));

export const Header = (): React.ReactElement => {
  const isMobile = useIsMobile();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-background/80 backdrop-blur-md print:hidden">
      <div className="container mx-auto flex items-center justify-between px-6 py-3.5">
        <Link
          to="/"
          className="group inline-flex items-center gap-2.5 text-xl md:text-2xl font-semibold tracking-tight text-foreground transition-colors hover:text-amber-700 dark:hover:text-emerald-400"
        >
          <SiteIcon />
          <span className="font-script">Yashodhan</span>
        </Link>

        <div className="flex items-center gap-2">{isMobile ? <MobileNav /> : <DesktopNav />}</div>
      </div>
    </header>
  );
};
