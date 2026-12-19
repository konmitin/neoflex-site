import ButtonPrimary from "../../buttons/ButtonPrimary/ButtonPrimary";
import "./Header.scss";
import { Link, NavLink } from "react-router-dom";

export default function Header() {
  return (
    <>
      <header className="header">
        <div className="header__container container">
          <NavLink to="/" className="header__logo">
            NeoBank
          </NavLink>

          <div className="header__menu">
            <nav className="menu">
              <ul className="menu__list">
                <li className="menu__item ">
                  <NavLink
                    to="/credit-card"
                    className={({ isActive }) =>
                      isActive ? "menu__link active" : "menu__link"
                    }
                  >
                    Credit card
                  </NavLink>
                </li>
                <li className="menu__item">
                  <NavLink
                    to="/product"
                    className={({ isActive }) =>
                      isActive ? "menu__link active" : "menu__link"
                    }
                  >
                    Product
                  </NavLink>
                </li>
                <li className="menu__item">
                  <NavLink
                    to="/account"
                    className={({ isActive }) =>
                      isActive ? "menu__link active" : "menu__link"
                    }
                  >
                    Account
                  </NavLink>
                </li>
                <li className="menu__item">
                  <NavLink
                    to="/resources"
                    className={({ isActive }) =>
                      isActive ? "menu__link active" : "menu__link"
                    }
                  >
                    Resources
                  </NavLink>
                </li>
              </ul>
            </nav>
          </div>

          <div className="header__buttons">
            <ButtonPrimary text="Online Bank"></ButtonPrimary>
          </div>
        </div>
      </header>
    </>
  );
}
