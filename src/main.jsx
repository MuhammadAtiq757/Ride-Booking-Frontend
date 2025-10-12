import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter } from "react-router";
import Router from "./routes/Router.jsx";
import { store } from "./redux/store.js";
import { Provider as ReduxProvider } from "react-redux";
import { ToastContainer } from "react-toastify";
import { UserProvider } from "./providers/UserProvider.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ToastContainer
      position="top-right"
      autoClose={3000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick
      pauseOnHover
      draggable
      theme="dark"
    />
    <ReduxProvider store={store}>
      <UserProvider>
      <BrowserRouter>
        <Router />
      </BrowserRouter>
      </UserProvider>
    </ReduxProvider>
  </StrictMode>
);
