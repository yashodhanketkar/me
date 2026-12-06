import { Provider } from "react-redux";

import MainUIWrapper from "./common";
import MainRouter from "./common/router";
import { store } from "./context/store";
import { ThemeProvider } from "./components/theme-provider";

const App = (): React.ReactElement => {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <Provider store={store}>
        <MainUIWrapper>
          <MainRouter />
        </MainUIWrapper>
      </Provider>
    </ThemeProvider>
  );
};

export default App;
