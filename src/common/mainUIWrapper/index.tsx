import { PageGridSpotlight } from "../spotlight";
import { Footer } from "./components/footer";
import { Header } from "./components/header";

const MainUIWrapper = ({ children }: { children: React.ReactNode }): React.ReactElement => {
  return (
    <div className="min-h-screen w-full flex flex-col antialiased">
      <Header />
      <PageGridSpotlight />
      <main className="flex-1 w-full">{children}</main>
      <Footer />
    </div>
  );
};

export default MainUIWrapper;
