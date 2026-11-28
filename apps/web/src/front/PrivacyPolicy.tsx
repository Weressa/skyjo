import "./about.css";
import { useLanguage } from "../context/LanguageContext";
import { LanguageSelector } from "./LanguageSelector";

export function PrivacyPolicy() {
    const { t } = useLanguage();
    return (
        <div className="about-page">

            {/* Navigation */}
            <header className="about-navbar">
                <a href="/" className="about-logo">🌼 SKYJO</a>

                <nav>
                    <a href="/">Home</a>
                    <a href="/about" className="active">About</a>
                </nav>

                <div className="about-nav-right">
                <LanguageSelector />

                <a href="/" className="about-nav-button">
                    Back to Lobby →
                </a>
                </div>
            </header>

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

            {/* Footer */}
            <footer className="about-footer">
                <p>🌼 SKYJO — Made with love and a little bit of luck.</p>

                <div>
                    <a href="./PrivacyPolicy">Privacy Policy</a>
                    <a href="./TermsOfUse">Terms of Use</a>
                    <a href="./about">About the game</a>

                </div>

                <small>© 2026 Skyjo Project — 42 School</small>
            </footer>

        </div>
    );
}
