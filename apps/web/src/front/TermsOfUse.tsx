import "./about.css";
import { LanguageSelector } from "./LanguageSelector";

export function TermsOfUse() {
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
