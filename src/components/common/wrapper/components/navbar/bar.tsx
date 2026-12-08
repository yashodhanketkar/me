import { NavLink } from "react-router-dom";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { navs, type nav } from "./navs";
import { ThemeDropDown } from "./theme";

const Navbar = () => {
  return (
    <div className="inline-flex gap-1 items-center">
      <NavigationMenu>
        <NavigationMenuList>
          {navs.map((nav) => (
            <NavFactory key={nav.name + nav.link} name={nav.name} link={nav.link} />
          ))}
        </NavigationMenuList>
      </NavigationMenu>
      <ThemeDropDown />
    </div>
  );
};

const NavFactory = ({ name, link }: nav) => {
  return (
    <NavigationMenuItem>
      <NavigationMenuLink
        className={navigationMenuTriggerStyle()}
        render={<NavLink to={link}>{name}</NavLink>}
      />
    </NavigationMenuItem>
  );
};

export default Navbar;
