import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Mail, CircleUserRound, Code } from "lucide-react";
import type { IconType } from "react-icons/lib";

type Social = { link: string; Icon: IconType; app: boolean; label: string };
const socials: Social[] = [
  {
    link: "mailto:kykyashodhan@gmail.com",
    Icon: Mail,
    app: true,
    label: "Email",
  },
  {
    link: "https://github.com/yashodhanketkar",
    Icon: Code,
    app: false,
    label: "GitHub",
  },
  {
    link: "https://orcid.org/0000-0003-1441-3247",
    Icon: CircleUserRound,
    app: false,
    label: "Orcid",
  },
];

const currentYear = new Date().getFullYear();

export const Footer = () => {
  return (
    <footer className="w-full border-t bg-background text-foreground">
      <div className="mx-auto flex max-w-7xl flex-col md:items-center justify-between gap-6 px-8 py-6 md:flex-row">
        <div className="font-script text-2xl font-bold">Yashodhan</div>
        <FooterSocials />
        <FooterInfo />
      </div>
    </footer>
  );
};

const SocialFactory = ({ social }: { social: Social }) => {
  const { label, link, app, Icon } = social;

  return (
    <a
      href={link}
      aria-label={label}
      target={app ? undefined : "_blank"}
      rel={app ? undefined : "noreferrer noopener nofollow"}
      className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}
    >
      <Icon className="h-4 w-4" />
    </a>
  );
};

export const FooterSocials = () => {
  return (
    <div className="inline-flex items-center gap-1">
      {socials.map((social) => (
        <SocialFactory key={social.link} social={social} />
      ))}
    </div>
  );
};

export const FooterInfo = () => {
  return <p className="text-xs text-muted-foreground">{currentYear} © Yashodhan Ketkar</p>;
};
