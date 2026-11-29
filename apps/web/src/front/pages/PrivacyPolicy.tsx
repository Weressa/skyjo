import "../about.css";
import { useLanguage } from "../../context/LanguageContext";
import { LanguageSelector } from "../components/LanguageSelector";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";

export function PrivacyPolicy() {
    const { t } = useLanguage();
    return (
        <div className="about-page">
            <Header />
            <main>

                {/* Hero */}
                <section className="about-hero">
                    <div className="hero-content">

                        <h1>
                            Privacy Policy
                        </h1>
                    </div>

                </section>

                {/* How to play */}
                <section className="how-section" id="how-to-play">

                    <div className="about-steps">

                        <article className="about-step-card">
                            <span className="step-number">01</span>
                        <h2>About This  <span>Policy</span></h2>
                            <p>
                                Skyjo is an online card game developed as part of an educational 
                                and evaluation project ft_transcendence by students at 42 Paris.
                                The platform allows users to play the Skyjo card game online with other 
                                users through their registered accounts.

                                This Privacy Policy explains what information is collected 
                                and processed by the web application, who can access it, 
                                how long it is retained and what rights users have regarding their personal data.                            </p>
                        </article>
                        </div>
                </section>

                {/* Call to action */}
                <section className="about-cta">
                    <span>🌸 🌼 🌸</span>
                    <h2>Ready to play?</h2>
                    <p>
                        Gather your friends, shuffle the cards
                        and let the fun begin!
                    </p>

                    <a href="/" className="about-button">
                        Let's Play! →
                    </a>
                </section>

            </main>
        <Footer />
        </div>
    );
}
