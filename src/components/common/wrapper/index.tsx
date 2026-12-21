import { useIsMobile } from "@/hooks/useMediaQuery";
import { PageGridSpotlight } from "../spotlight";
import { Footer } from "./components/footer";
import { Header } from "./components/header";

const MainUIWrapper = ({ children }: { children: React.ReactNode }): React.ReactElement => {
  const isMobile = useIsMobile();

  return (
    <div className="min-h-screen w-full flex flex-col antialiased">
      <Header />
      {!isMobile && <PageGridSpotlight />}
      <main className="flex-1 w-full md:mb-16">{children}</main>
      <Footer />
    </div>
  );
};

export default MainUIWrapper;
