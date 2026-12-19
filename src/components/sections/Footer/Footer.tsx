import "./Footer.scss";
import logoImg from "@/assets/img/logo.png";

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="footer__container container">
          <div className="footer__top">
            <div className="footer__logo-block">
              <div className="footer__logo">
                <img src={logoImg} alt="Logo Neoflex" />
              </div>
              <nav className="footer__contacts">
                <a href="tel:74959842513" className="footer__phone">
                  +7 (495) 984 25 13
                </a>
                <a href="mailto:info@neoflex.ru" className="footer__email">
                  info@neoflex.ru
                </a>
              </nav>
            </div>

            <nav className="footer__menu footer-menu">
              <ul className=" footer-menu__list">
                <li className="footer-menu__item">
                  <a href="#" className="footer-menu__link">
                    About bank
                  </a>
                </li>
                <li className="footer-menu__item">
                  <a href="#" className="footer-menu__link">
                    Ask a Question
                  </a>
                </li>
                <li className="footer-menu__item">
                  <a href="#" className="footer-menu__link">
                    Quality of service
                  </a>
                </li>
                <li className="footer-menu__item">
                  <a href="#" className="footer-menu__link">
                    Requisites
                  </a>
                </li>
                <li className="footer-menu__item">
                  <a href="#" className="footer-menu__link">
                    Press center
                  </a>
                </li>
                <li className="footer-menu__item">
                  <a href="#" className="footer-menu__link">
                    Bank career
                  </a>
                </li>
                <li className="footer-menu__item">
                  <a href="#" className="footer-menu__link">
                    Investors
                  </a>
                </li>
                <li className="footer-menu__item">
                  <a href="#" className="footer-menu__link">
                    Analytics
                  </a>
                </li>
                <li className="footer-menu__item">
                  <a href="#" className="footer-menu__link">
                    Business and processes
                  </a>
                </li>
                <li className="footer-menu__item">
                  <a href="#" className="footer-menu__link">
                    Compliance and business ethics
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          <p className="footer__sub-description">
            We use cookies to personalize our services and improve the user
            experience of our website. Cookies are small files containing
            information about previous visits to a website. If you do not want
            to use cookies, please change your browser settings
          </p>
        </div>
      </footer>
    </>
  );
}
