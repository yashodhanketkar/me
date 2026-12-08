import { ThemeProvider } from "./components/theme-provider";
import { lazy } from "react";
const Wrapper = lazy(() => import("./components/common/wrapper"));
const MainRouter = lazy(() => import("./components/common/router"));

const App = (): React.ReactElement => {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <Wrapper>
        <MainRouter />
      </Wrapper>
    </ThemeProvider>
  );
};

export default App;
