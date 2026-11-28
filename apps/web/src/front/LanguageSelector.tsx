
import { useLanguage } from "../context/LanguageContext";

export function LanguageSelector() {
    const { language, setLanguage } = useLanguage();

    return (
        <label>
            Language:{" "}
            <select
                value={language}
                onChange={(event) =>
                    setLanguage(event.target.value as "en" | "fr" | "ar")
                }
            >
                <option value="en">English</option>
                <option value="fr">Français</option>
                <option value="ar">العربية</option>
            </select>
        </label>
    );
}
