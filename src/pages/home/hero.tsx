import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ProfileLinkType = {
  label: string;
  link: string;
  iconPath: string;
};

const profileLinks: ProfileLinkType[] = [
  {
    label: "GitHub",
    link: "https://github.com/yashodhanketkar",
    iconPath: "/images/logo/github.svg",
  },
  {
    label: "LinkedIn",
    link: "https://www.linkedin.com/in/yashodhanketkar/",
    iconPath: "/images/logo/linkedin.svg",
  },
  {
    label: "Youtube",
    link: "https://www.youtube.com/@yashodhanketkar",
    iconPath: "/images/logo/youtube.svg",
  },
];

export const Hero = () => {
  return (
    <div className="max-w-3xl mx-auto py-16 text-center px-2 md:px-8 md:pt-48 md:pb-24 md:text-left">
      <h1 className="text-4xl font-medium tracking-tight font-comf">Yashodhan Ketkar</h1>
      <p className="my-3 text-lg text-muted-foreground font-comf">
        Web developer &amp; IT auditor specializing in FinTech cybersecurity.
      </p>
      <div className="flex items-center justify-center md:justify-start gap-2 mt-4 w-full">
        {profileLinks.map((profileLink) => (
          <ProfileButton key={profileLink.link} {...profileLink} />
        ))}
      </div>
    </div>
  );
};

const ProfileButton = ({ label, link, iconPath }: ProfileLinkType) => {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={cn(buttonVariants({ variant: "outline", size: "icon-lg" }))}
    >
      <img src={iconPath} alt={label} className="h-4 w-4 dark:invert" />
    </a>
  );
};
