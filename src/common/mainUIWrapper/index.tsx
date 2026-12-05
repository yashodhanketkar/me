import { Footer } from "./components/footer";
import { Header } from "./components/header";

const MainUIWrapper = ({ children }: { children: React.ReactNode }): React.ReactElement => {
  return (
    <div className="min-h-screen w-screen flex flex-col justify-between">
      <Header />
      <main className="mb-auto container">{children}</main>
      <Footer />
    </div>
  );
};

export default MainUIWrapper;
