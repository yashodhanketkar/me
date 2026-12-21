import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";

type SocialItem = {
  name: string;
  type: string;
  url: string;
  iconPath: string;
};

const socialList: SocialItem[] = [
  {
    name: "yashodhanketkar",
    type: "github",
    url: "https://github.com/yashodhanketkar",
    iconPath: "/images/logo/github.svg",
  },
  {
    name: "yashodhanketkar",
    type: "linkedin",
    url: "https://www.linkedin.com/in/yashodhanketkar/",
    iconPath: "/images/logo/linkedin.svg",
  },
  {
    name: "0000-0003-1441-3247",
    type: "orcid",
    url: "https://orcid.org/0000-0003-1441-3247",
    iconPath: "/images/logo/orcid.svg",
  },
  {
    name: "yashodhanketkar.com",
    type: "home",
    url: "https://yashodhan-ketkar.web.app",
    iconPath: "/images/logo/web.svg",
  },
];

const SocialLinkFactory = ({ name, type, url, iconPath }: SocialItem) => {
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer noopener"
      className={cn(
        buttonVariants({ variant: "outline", size: "sm" }),
        "group justify-between h-9 rounded-lg border-border/80 bg-background/50 px-3 text-xs font-medium",
        "hover:border-amber-500/50 dark:hover:border-emerald-500/50 hover:text-amber-700 dark:hover:text-emerald-400 transition-colors",
      )}
    >
      <span className="inline-flex items-center gap-2 truncate">
        <img className="h-4 w-4 dark:invert" src={iconPath} alt={type} />
        <span className="truncate">{name}</span>
      </span>
      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
};

export const ResumeHeader = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-6">
      <div className="md:col-span-4 flex justify-center order-1 md:order-2">
        <div className="relative h-28 w-28 md:h-40 md:w-40 overflow-hidden rounded-full border-2 border-amber-500/30 dark:border-emerald-500/30 bg-muted shadow-sm">
          <img
            src="/images/photo.webp"
            alt="Yashodhan Ketkar"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-2.5 order-2 md:order-1">
        {socialList.map((social) => (
          <SocialLinkFactory key={social.url} {...social} />
        ))}
      </div>
    </div>
  );
};
