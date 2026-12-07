
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";

import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/components.css";

import App from "./App.jsx";
import { store } from "./redux/store";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <Provider store={store}>
            <App />
        </Provider>
    </StrictMode>
);
