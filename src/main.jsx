import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { applyBrand } from "./core/theme/applyBrand";
import { appConfig } from "./config/app.config";
import { HomePage } from "./modules/home/pages/HomePage";
import { Footer } from "./shared/layout/Footer";
import { Header } from "./shared/layout/Header";
import "./styles/index.css";

applyBrand(appConfig.brand);

createRoot(document.getElementById("root")).render(
  <StrictMode><Header /><main><HomePage /></main><Footer /></StrictMode>,
);
