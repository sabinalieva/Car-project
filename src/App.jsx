// External Css
import "./App.css";

// Router
import { AppRouter } from "./routes/AppRouter";

// Redux
import { store } from "./redux/store";
import { Provider } from "react-redux";

// Toaster
import { Toaster } from "react-hot-toast";


export const App = () => {
  return (
    <Provider store={store}>
      <AppRouter />
      <Toaster
        position="top-right"
        reverseOrder={false}
      />
    </Provider>
  )
}
