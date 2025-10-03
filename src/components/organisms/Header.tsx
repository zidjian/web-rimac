import logo from "../../assets/logo.svg";
import { Icon } from "../atoms/Icon";

import "./Header.scss";

export function Header() {
    return (
        <header className="header">
            <img src={logo} alt="Rimac Logo" className="header__logo" />
            <div className="header__contact">
                <span className="header__contact-text">¡Compra por este medio!</span>
                <p className="header__contact-phone">
                    <Icon name="phone" className="header__contact-icon" />
                    (01) 411 6001
                </p>
            </div>
        </header>
    );
}
