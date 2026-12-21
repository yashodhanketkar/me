import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";
import { SiteIcon } from "../icon";

type Social = { link: string; app: boolean; label: string; iconpath?: string };
const socials: Social[] = [
  {
    link: "mailto:kykyashodhan@gmail.com",
    app: true,
    label: "Email",
    iconpath: "/images/logo/gmail.svg",
  },
  {
    link: "https://github.com/yashodhanketkar",
    app: false,
    label: "GitHub",
    iconpath: "/images/logo/github.svg",
  },
  {
    link: "https://orcid.org/0000-0003-1441-3247",
    app: false,
    label: "Orcid",
    iconpath: "/images/logo/orcid.svg",
  },
];

const currentYear = new Date().getFullYear();

export const Footer = () => {
  return (
    <footer className="w-full border-t bg-muted/25 z-10 text-foreground backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl flex-col md:items-center justify-between gap-2 px-8 py-2">
        <div className="mx-auto w-full flex flex-col md:flex-row justify-between border-black/5 border-b p-4">
          <div className="flex flex-col">
            <div className="font-script text-2xl font-bold inline-flex gap-2">
              <SiteIcon />
              Yashodhan
            </div>
            <span className="text-xs text-muted-foreground px-2 font-comf">
              Web &amp; Cybersecurity Consultant
            </span>
          </div>
          <FooterLinks />
          <FooterSocials />
        </div>
        <FooterInfo />
      </div>
    </footer>
  );
};

const FooterLinks = () => {
  return (
    <div className="flex flex-col text-sm text-muted-foreground gap-1">
      <p className="text-white font-semibold">Other Pages</p>
      <Link to="/">Home</Link>
      <Link to="/projects">Projects</Link>
      <Link to="/research">Research</Link>
      <Link to="/resume">Resume</Link>
    </div>
  );
};

const SocialFactory = ({ label, link, app, iconpath }: Social) => {
  return (
    <Link
      to={link}
      aria-label={label}
      target={app ? undefined : "_blank"}
      rel={app ? undefined : "noreferrer noopener nofollow"}
      className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}
    >
      <img src={iconpath} alt={label} className="h-4 w-4 dark:invert" />
    </Link>
  );
};

export const FooterSocials = () => {
  return (
    <div className="inline-flex items-center space-x-1">
      {socials.map((social) => (
        <SocialFactory key={social.link} {...social} />
      ))}
    </div>
  );
};

export const FooterInfo = () => {
  return (
    <p className="text-xs text-muted-foreground my-2">
      {currentYear} © Yashodhan Ketkar. All rights reserved.
    </p>
  );
};
