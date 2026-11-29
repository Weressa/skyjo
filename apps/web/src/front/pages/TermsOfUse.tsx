import "../about.css";
import { useLanguage } from "../../context/LanguageContext";
import { LanguageSelector } from "../components/LanguageSelector";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";

export function TermsOfUse() {
    return (
        <div className="about-page">
        <Header />
            <main>

                {/* Hero */}
                <section className="about-hero">
                    <div className="hero-content">

                        <h1>
                            <span>Skyjo</span>'s Terms Of Use
                        </h1>

                        <p>

                            Welcome to our online gaming platform Skyjo!
                            These Terms of Service govern your access to and use of our website, including its features, games and online multiplayer services.
                            By accessing or using the platform, you are agreeing to these Terms of Service. If you do not agree with these terms, you must not use the platform.                        
                        </p>

                    </div>

                    <div className="hero-card">
                        <div className="hero-flower">✿</div>

                        <div className="mini-cards">
                            <div className="mini-card pink">-2</div>
                            <div className="mini-card yellow">5</div>
                            <div className="mini-card blue">0</div>
                            <div className="mini-card green">3</div>
                        </div>

                        <h2>Play. Think. Win!</h2>
                        <p>The fun is in the cards!</p>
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
