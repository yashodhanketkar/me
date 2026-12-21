import { Menu } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { navs } from "./navs";
import {
  Drawer,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { ThemeSwitch } from "./theme";
import { SiteIcon } from "../../icon";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const closeDrawer = () => setOpen(false);

  return (
    <Drawer swipeDirection="right" open={open} onOpenChange={setOpen} showSwipeHandle>
      <DrawerTrigger
        render={
          <Button variant="outline" size="icon" aria-label="Open menu">
            <Menu />
          </Button>
        }
      />
      <DrawerContent className="w-75 bg-amber-50 dark:bg-emerald-950">
        <DrawerHeader>
          <DrawerTitle className="font-bold font-script text-2xl inline-flex gap-2 items-center">
            <SiteIcon />
            <span className="text-sm">Yashodhan Ketkar</span>
          </DrawerTitle>
        </DrawerHeader>
        <div className="flex flex-col gap-4 p-4">
          {navs.map((nav) => (
            <Button
              variant="link"
              key={nav.link + nav.name}
              onClick={closeDrawer}
              className="flex items-center space-x-2 mr-auto font-semibold"
            >
              <NavLink to={nav.link}>{nav.name}</NavLink>
            </Button>
          ))}
        </div>
        <DrawerFooter>
          <ThemeSwitch />
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
};

export default Navbar;
