import darkLogo from "@/assets/darkLogo.svg";
import lightLogo from "@/assets/lightLogo.svg";

export const SiteIcon = () => {
  return (
    <>
      <img
        src={lightLogo}
        alt="Yashodhan logo"
        className="h-7 w-auto block dark:hidden object-contain"
      />
      <img
        src={darkLogo}
        alt="Yashodhan logo"
        className="h-7 w-auto hidden dark:block object-contain"
      />
    </>
  );
};
