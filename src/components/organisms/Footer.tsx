import logo from "../../assets/logo-white.svg";

import "./Footer.scss";

export function Footer() {
    return (
        <footer className="footer">
            <div className="footer__content">
                <img src={logo} alt="Rimac Logo" className="footer__logo" />
                <p className="footer__copy">© 2024 Rimac Seguros y Reaseguros</p>
            </div>
        </footer>
    );
}
