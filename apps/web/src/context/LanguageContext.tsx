
import {
    createContext,
    useContext,
    useState,
    useEffect,
    type ReactNode,
} from "react";

// Languages supported by our application
export type Language = "en" | "fr" | "ar";

// All translations
const translations = {
    en: {
        lobby: "Lobby",
        about: "About the game",
        privacy: "Privacy Policy",
        terms: "Terms of Use",
        back: "Back to Lobby",
    },
    fr: {
        lobby: "Salon",
        about: "À propos du jeu",
        privacy: "Politique de confidentialité",
        terms: "Conditions d'utilisation",
        back: "Retour au salon",
    },
    ar: {
        lobby: "الردهة",
        about: "حول اللعبة",
        privacy: "سياسة الخصوصية",
        terms: "شروط الاستخدام",
        back: "العودة إلى الردهة",
    },
};

// Define what the context provides
type LanguageContextType = {
    language: Language;
    setLanguage: (language: Language) => void;
    t: (key: keyof typeof translations.en) => string;
};

const LanguageContext = createContext<LanguageContextType | null>(null);

// Provider shared by the whole application
export function LanguageProvider({ children }: { children: ReactNode }) {
    const [language, setLanguage] = useState<Language>(() => {
        const saved = localStorage.getItem("skyjo-language");

        if (saved === "en" || saved === "fr" || saved === "ar") {
            return saved;
        }

        return "en";
    });

    // Save language and update page direction
    useEffect(() => {
        localStorage.setItem("skyjo-language", language);

        document.documentElement.lang = language;
        document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    }, [language]);

    // Translation function
    function t(key: keyof typeof translations.en) {
        return translations[language][key];
    }

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

// Custom hook to access the language anywhere
export function useLanguage() {
    const context = useContext(LanguageContext);

    if (!context) {
        throw new Error("useLanguage must be used inside LanguageProvider");
    }

    return context;
}
