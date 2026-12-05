import { Navbar as DesktopNav } from "./navbar/bar";
import { Navbar as MobileNav } from "./navbar/drawer";
import { useIsMobile } from "@/hooks/useMediaQuery";

export const Header = (): React.ReactElement => {
  const isMobile = useIsMobile();

  return (
    <header className="sticky top-0 z-50  w-full border-b-2 border-foreground/5 px-4 py-2 shadow-lg shadow-black/15 bg-muted backdrop-blur-sm">
      <div className="container mx-auto flex flex-row items-center gap-2">
        <p className="font-bold text-2xl text-foreground font-script">Yashodhan</p>

        <div className="ml-auto flex items-center gap-2">
          {isMobile ? <MobileNav /> : <DesktopNav />}
        </div>
      </div>
    </header>
  );
};
