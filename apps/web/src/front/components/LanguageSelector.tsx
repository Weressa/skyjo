
import { useLanguage,     useDirection, } from "../../context/LanguageContext";

export function LanguageSelector() {
    const { language, setLanguage } = useLanguage();
      const { t } = useLanguage();
      const { direction } = useDirection();

    return (
<label className="flex items-center gap-2">
    {language === "ar" ? (
        <>
            <select
                dir="ltr"
                value={language}
                onChange={(event) =>
                    setLanguage(event.target.value as "en" | "fr" | "ar")
                }
            >
                <option value="en">English</option>
                <option value="fr">Français</option>
                <option value="ar">العربية</option>
            </select>
            <span dir="rtl"> {t("lang")}</span>
        </>
    ) : (
        <>
            <span>{t("lang")}</span>
            <select
                dir="ltr"
                value={language}
                onChange={(event) =>
                    setLanguage(event.target.value as "en" | "fr" | "ar")
                }
            >
                <option value="en">English</option>
                <option value="fr">Français</option>
                <option value="ar">العربية</option>
            </select>
        </>
    )}
</label>
    );
}
