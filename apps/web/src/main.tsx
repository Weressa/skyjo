import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./style.css";
import { AboutTheGame } from "./front/pages/AboutTheGame";
import { PrivacyPolicy } from "./front/pages/PrivacyPolicy";
import { TermsOfUse } from "./front/pages/TermsOfUse";

// New imports for language management
import { LanguageProvider } from "./context/LanguageContext";
import { LanguageSelector } from "./front/components/LanguageSelector";


//find root element in html file
const element = document.getElementById("root");
if (!element) throw new Error("Missing React mount element #root");

//create the React root
//meaning "React show the screen described by App here."

// Check the current URL
const currentPath = window.location.pathname.replace(/\/+$/, "");

let page;

switch (currentPath) {
    case "/":
        page = <App />;
        break;

    case "/about":
        page = <AboutTheGame />;
        break;

    case "/PrivacyPolicy":
        page = <PrivacyPolicy />;
        break;

    case "/TermsOfUse":
        page = <TermsOfUse />;
        break;

    default:
        page = <App />;
        break;
}

// Display the selected page
createRoot(element).render(
    <StrictMode>
        <LanguageProvider>
            <header className="site-header">
            </header>

            {page}
        </LanguageProvider>
    </StrictMode>,
);