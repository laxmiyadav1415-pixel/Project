import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { BrowserRouter } from "react-router-dom"
import { AppContextProvider } from './context/AppContext.jsx'

import AOS from "aos";
import "aos/dist/aos.css";

AOS.init({
  duration: 1200,
  once: true,
  offset: 100,
});

//createRoot(document.getElementById('root')).render(
ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
    <AppContextProvider>
      <App />
    </AppContextProvider>
  </BrowserRouter>
); 


