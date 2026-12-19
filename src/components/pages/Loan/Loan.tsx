import "./Loan.scss";
import ButtonPrimary from "../../buttons/ButtonPrimary/ButtonPrimary";
import Header from "../../sections/Header/Header";
import Footer from "../../sections/Footer/Footer";
import creditCardImg from "@/assets/img/creditcard.png";

import { useState } from 'react';

export default function Loan() {
  let [amount, setAmount] = useState(120000);

  return (
    <>
      <div className="wrapper">
        <Header />

        <section className="top-banner">
          <div className="top-banner__container container">
            <div className="top-banner__left">
              <h1 className="top-banner__title title title_h1">
                Platinum digital credit card
              </h1>

              <p className="top-banner__description text">
                Our best credit card. Suitable for everyday spending and
                shopping. <br />
                Cash withdrawals and transfers without commission and interest.
              </p>

              <ul className="top-banner__benefits">
                <li className="top-banner__benefit">
                  <h3 className="title title_h3">Up to 160 days</h3>
                  <p className="text">No percent</p>
                </li>
                <li className="top-banner__benefit">
                  <h3 className="title title_h3">Up to 600 000 ₽</h3>
                  <p className="text">Credit limit</p>
                </li>
                <li className="top-banner__benefit">
                  <h3 className="title title_h3">0 ₽</h3>
                  <p className="text">Card service is free</p>
                </li>
              </ul>

              <ButtonPrimary text="Apply for card"></ButtonPrimary>
            </div>
            <div className="top-banner__right">
              <picture>
                <source srcSet={creditCardImg} type="image/png" />
                <img src={creditCardImg} alt="Credit Card Image" />
              </picture>
            </div>
          </div>
        </section>

        <main className="main">
          <section className="loan-tabs">
            <div className="container">
              <nav className="loan-tabs__tabs">
                <button
                  type="button"
                  className="loan-tabs__tab loan-tabs__tab--active"
                >
                  About card
                </button>
                <button type="button" className="loan-tabs__tab text">
                  Rates and conditions
                </button>
                <button type="button" className="loan-tabs__tab  text">
                  Cashback
                </button>
                <button type="button" className="loan-tabs__tab  text">
                  FAQ
                </button>
              </nav>
            </div>
          </section>

          <section className="card-benefits">
            <div className="card-benefits__container container">
              <div className="card-benefits__grid">
                <article className="benefit-card benefit-card--light benefit-card--active">
                  <div className="benefit-card__icon">
                    <svg
                      width="40"
                      height="40"
                      viewBox="0 0 40 40"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M5 14C5 12.1144 5 11.1716 5.58579 10.5858C6.17157 10 7.11438 10 9 10H31C32.8856 10 33.8284 10 34.4142 10.5858C35 11.1716 35 12.1144 35 14V26C35 27.8856 35 28.8284 34.4142 29.4142C33.8284 30 32.8856 30 31 30H9C7.11438 30 6.17157 30 5.58579 29.4142C5 28.8284 5 27.8856 5 26V14Z"
                        fill="#2A4157"
                        fill-opacity="0.24"
                      />
                      <ellipse
                        cx="20.3333"
                        cy="20.3333"
                        rx="3.33333"
                        ry="3.33333"
                        fill="#222222"
                      />
                      <rect
                        x="8"
                        y="13"
                        width="3"
                        height="1"
                        rx="0.5"
                        fill="#222222"
                      />
                      <rect
                        x="29"
                        y="26"
                        width="3"
                        height="1"
                        rx="0.5"
                        fill="#222222"
                      />
                    </svg>
                  </div>
                  <h2 className="benefit-card__title title title_h2">
                    Up to 50 000 ₽
                  </h2>
                  <p className="benefit-card__text text">
                    Cash and transfers without commission and percent
                  </p>
                </article>

                <article className="benefit-card benefit-card--muted">
                  <div className="benefit-card__icon">
                    <svg
                      width="40"
                      height="40"
                      viewBox="0 0 40 40"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M12.3662 6.66691C12.5079 6.66676 12.5787 6.66668 12.6227 6.71062C12.6667 6.75457 12.6667 6.82531 12.6667 6.9668V10.8337C12.6668 11.662 13.3384 12.3337 14.1667 12.3337C14.995 12.3337 15.6665 11.662 15.6667 10.8337V6.96669C15.6667 6.82527 15.6667 6.75455 15.7106 6.71062C15.7545 6.66669 15.8252 6.66669 15.9667 6.66669H24.0337C24.1751 6.66669 24.2458 6.66669 24.2897 6.71062C24.3337 6.75455 24.3337 6.82527 24.3337 6.96669V10.8337C24.3338 11.662 25.0053 12.3337 25.8337 12.3337C26.6618 12.3335 27.3335 11.6619 27.3337 10.8337V6.9668C27.3337 6.82531 27.3337 6.75457 27.3777 6.71062C27.4216 6.66668 27.4925 6.66676 27.6341 6.66691C30.9864 6.67059 32.7244 6.73428 33.8284 7.83826C35 9.00983 35 10.8955 35 14.6667V25.3334C35 29.1046 35 30.9902 33.8284 32.1618C32.6569 33.3334 30.7712 33.3334 27 33.3334H13C9.22876 33.3334 7.34315 33.3334 6.17157 32.1618C5 30.9902 5 29.1046 5 25.3334V14.6667C5 10.8954 5 9.00983 6.17157 7.83826C7.27559 6.73424 9.01367 6.67058 12.3662 6.66691Z"
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        fill="#2A4157"
                        fill-opacity="0.24"
                      />
                      <path
                        d="M14.1667 4.16669L14.1667 10.8334"
                        stroke-linecap="round"
                        stroke="#222222"
                      />
                      <path
                        d="M25.8332 4.16669L25.8333 10.8334"
                        stroke-linecap="round"
                        stroke="#222222"
                      />
                      <circle cx="12" cy="16" r="1" fill="#222222" />
                      <circle cx="17" cy="16" r="1" fill="#222222" />
                      <circle cx="23" cy="16" r="1" fill="#222222" />
                      <circle cx="28" cy="16" r="1" fill="#222222" />
                      <circle cx="12" cy="22" r="1" fill="#222222" />
                      <circle cx="17" cy="22" r="1" fill="#222222" />
                      <circle cx="23" cy="22" r="1" fill="#222222" />
                      <circle cx="28" cy="22" r="1" fill="#222222" />
                      <circle cx="12" cy="28" r="1" fill="#222222" />
                      <circle cx="17" cy="28" r="1" fill="#222222" />
                      <circle cx="23" cy="28" r="1" fill="#222222" />
                      <circle cx="28" cy="28" r="1" fill="#222222" />
                    </svg>
                  </div>
                  <h2 className="benefit-card__title title title_h2">
                    Up to 160 days
                  </h2>
                  <p className="benefit-card__text text">
                    Without percent on the loan
                  </p>
                </article>

                <article className="benefit-card benefit-card--light">
                  <div className="benefit-card__icon">
                    <svg
                      width="40"
                      height="40"
                      viewBox="0 0 40 40"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle
                        cx="20"
                        cy="20"
                        r="15"
                        fill="#2A4157"
                        fill-opacity="0.24"
                      />
                      <path
                        d="M8.33325 4.67306C6.81306 5.55074 5.55068 6.81312 4.673 8.33331"
                        stroke-linecap="round"
                        stroke="#222222"
                      />
                      <path
                        d="M31.6667 4.67306C33.1869 5.55074 34.4493 6.81312 35.327 8.33331"
                        stroke-linecap="round"
                        stroke="#222222"
                      />
                      <path
                        d="M20 10.8333V19.75C20 19.8881 20.1119 20 20.25 20H27.5"
                        stroke-linecap="round"
                        stroke="#222222"
                      />
                    </svg>
                  </div>
                  <h2 className="benefit-card__title title title_h2">
                    Free delivery
                  </h2>
                  <p className="benefit-card__text text">
                    We will deliver your card by courier at a convenient place
                    and time for you
                  </p>
                </article>

                <article className="benefit-card benefit-card--muted benefit-card--wide">
                  <div className="benefit-card__icon">
                    <svg
                      width="40"
                      height="40"
                      viewBox="0 0 40 40"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M8.19137 15.18C8.25876 14.3039 8.29245 13.8659 8.58 13.5996C8.86754 13.3333 9.30685 13.3333 10.1855 13.3333H29.8147C30.6933 13.3333 31.1326 13.3333 31.4202 13.5996C31.7077 13.8659 31.7414 14.3039 31.8088 15.18L32.6708 26.3864C32.981 30.4192 33.1362 32.4356 31.9488 33.7178C30.7614 35 28.7391 35 24.6944 35H15.3058C11.2611 35 9.23873 35 8.05137 33.7178C6.86401 32.4356 7.01912 30.4192 7.32933 26.3864L8.19137 15.18Z"
                        fill="#2A4157"
                        fill-opacity="0.24"
                      />
                      <path
                        d="M14.1667 13.3333L14.1667 10.8333C14.1667 7.61168 16.7784 5.00001 20.0001 5.00001C23.2217 5.00001 25.8334 7.61168 25.8334 10.8333L25.8334 13.3333"
                        stroke="#222222"
                      />
                      <path
                        d="M13.6667 19.1667C13.6667 19.4428 13.8906 19.6667 14.1667 19.6667C14.4429 19.6667 14.6667 19.4428 14.6667 19.1667H14.1667H13.6667ZM14.1667 19.1667H14.6667V16.6667H14.1667H13.6667V19.1667H14.1667Z"
                        fill="#222222"
                      />
                      <path
                        d="M25.3333 19.1667C25.3333 19.4428 25.5571 19.6667 25.8333 19.6667C26.1094 19.6667 26.3333 19.4428 26.3333 19.1667H25.8333H25.3333ZM25.8333 19.1667H26.3333V16.6667H25.8333H25.3333V19.1667H25.8333Z"
                        fill="#222222"
                      />
                    </svg>
                  </div>
                  <h2 className="benefit-card__title title title_h2">
                    Up to 12 months
                  </h2>
                  <p className="benefit-card__text text">
                    No percent. For equipment, clothes and other purchases in
                    installments
                  </p>
                </article>

                <article className="benefit-card benefit-card--light benefit-card--wide">
                  <div className="benefit-card__icon">
                    <svg
                      width="40"
                      height="40"
                      viewBox="0 0 40 40"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M5 14C5 12.1144 5 11.1716 5.58579 10.5858C6.17157 10 7.11438 10 9 10H31C32.8856 10 33.8284 10 34.4142 10.5858C35 11.1716 35 12.1144 35 14V26C35 27.8856 35 28.8284 34.4142 29.4142C33.8284 30 32.8856 30 31 30H9C7.11438 30 6.17157 30 5.58579 29.4142C5 28.8284 5 27.8856 5 26V14Z"
                        fill="#2A4157"
                        fill-opacity="0.24"
                      />
                      <circle cx="9.99992" cy="25" r="1.66667" fill="#222222" />
                      <rect
                        x="5"
                        y="15"
                        width="30"
                        height="3.33333"
                        fill="#222222"
                      />
                    </svg>
                  </div>
                  <h3 className="benefit-card__title title title_h2">
                    Convenient deposit and withdrawal
                  </h3>
                  <p className="benefit-card__text text">
                    At any ATM. Top up your credit card for free with cash or
                    transfer from other cards
                  </p>
                </article>
              </div>
            </div>
          </section>

          <section className="get-card">
            <div className="get-card__container container">
              <h2 className="get-card__title title title_h2">
                How to get a card
              </h2>

              <ul className="get-card__steps">
                <li className="get-card__step">
                  <div className="get-card__step-number">
                    <span className="get-card__step-circle">1</span>
                    <span className="get-card__step-line"></span>
                  </div>
                  <p className="text get-card__step-description">
                    Fill out an online application - you do not need to visit
                    the bank
                  </p>
                </li>
                <li className="get-card__step">
                  <div className="get-card__step-number">
                    <span className="get-card__step-circle">2</span>
                    <span className="get-card__step-line"></span>
                  </div>
                  <p className="text get-card__step-description">
                    Find out the bank's decision immediately after filling out
                    the application
                  </p>
                </li>
                <li className="get-card__step">
                  <div className="get-card__step-number">
                    <span className="get-card__step-circle">3</span>
                    <span className="get-card__step-line"></span>
                  </div>
                  <p className="text get-card__step-description">
                    The bank will deliver the card free of charge, wherever
                    convenient, to your city
                  </p>
                </li>
              </ul>
            </div>
          </section>

          <section className="card-customizer">
            <div className="card-customizer__container container">
              <div className="card-customizer__top">
                <div className="card-customizer__left">
                  <div className="card-customizer__header">
                    <h2 className="card-customizer__title title title_h2">
                      Customize your card
                    </h2>
                    <span className="card-customizer__step text">
                      Step 1 of 5
                    </span>
                  </div>

                  <div className="amount-select">
                    <div className="amount-select__label text">
                      Select amount
                    </div>
                    <div className="amount-select__value text">150 000</div>

                    <div className="amount-select__slider-wrapper">
                      <input
                        type="range"
                        min="15000"
                        max="600000"
                        step="5000"
                        defaultValue={amount}
                        onChange={(event) => {
                          setAmount(Number(event.target.value));
                        }}
                        className="amount-select__range"
                        aria-label="Select amount"
                      />
                      <span
                        style={{ width: (amount / 600000) * 100 + "%" }}
                        className="amount-select__range-line"
                      ></span>
                    </div>

                    <div className="amount-select__bounds">
                      <span className="amount-select__bound text">15 000</span>
                      <span className="amount-select__bound text">600 000</span>
                    </div>
                  </div>
                </div>

                <div className="card-customizer__right">
                  <div className="chosen-amount">
                    <h2 className="chosen-amount__title title title_h3">
                      You have chosen the amount
                    </h2>
                    <div className="chosen-amount__value text">150 000 ₽</div>
                  </div>
                </div>
              </div>

              <form className="contact-form" action="#" method="POST">
                <h2 className="contact-form__title title tilte_h3">
                  Contact Information
                </h2>

                <div className="contact-form__grid">
                  <div className="form-field">
                    <label
                      className="form-field__label text"
                      htmlFor="lastName"
                    >
                      Your last name
                      <span className="form-field__required">*</span>
                    </label>
                    <div className="form-field__control">
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        className="form-field__input"
                        placeholder="For Example Doe"
                      />
                      <span
                        className="form-field__icon form-field__icon--fail"
                        aria-hidden="true"
                      >
                        <svg>
                          <use href="#icon-field-error"></use>
                        </svg>
                      </span>
                      <span
                        className="form-field__icon form-field__icon--success"
                        aria-hidden="true"
                      >
                        <svg>
                          <use href="#icon-field-success"></use>
                        </svg>
                      </span>
                    </div>
                    <span className="form-field__error text">
                      Enter your last name
                    </span>
                  </div>

                  <div className="form-field">
                    <label
                      className="form-field__label text"
                      htmlFor="firstName"
                    >
                      Your first name
                      <span className="form-field__required">*</span>
                    </label>
                    <div className="form-field__control">
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        className="form-field__input"
                        placeholder="For Example Jhon"
                      />
                      <span
                        className="form-field__icon form-field__icon--fail"
                        aria-hidden="true"
                      >
                        <svg>
                          <use href="#icon-field-error"></use>
                        </svg>
                      </span>
                      <span
                        className="form-field__icon form-field__icon--success"
                        aria-hidden="true"
                      >
                        <svg>
                          <use href="#icon-field-success"></use>
                        </svg>
                      </span>
                    </div>
                    <span className="form-field__error text">
                      Enter your first name
                    </span>
                  </div>

                  <div className="form-field">
                    <label
                      className="form-field__label text"
                      htmlFor="patronymic"
                    >
                      Your patronymic
                    </label>
                    <div className="form-field__control">
                      <input
                        type="text"
                        id="patronymic"
                        name="patronymic"
                        className="form-field__input"
                        placeholder="For Example Victorovich"
                      />
                      <span
                        className="form-field__icon form-field__icon--fail"
                        aria-hidden="true"
                      >
                        <svg>
                          <use href="#icon-field-error"></use>
                        </svg>
                      </span>
                      <span
                        className="form-field__icon form-field__icon--success"
                        aria-hidden="true"
                      >
                        <svg>
                          <use href="#icon-field-success"></use>
                        </svg>
                      </span>
                    </div>
                    <span className="form-field__error text">
                      Enter your patronymic
                    </span>
                  </div>

                  <div className="form-field">
                    <label className="form-field__label text" htmlFor="term">
                      Select term
                      <span className="form-field__required">*</span>
                    </label>
                    <div className="form-field__control">
                      <select
                        id="term"
                        name="term"
                        className="form-field__select"
                        defaultValue="6"
                      >
                        <option value="6">6 month</option>
                        <option value="12">12 month</option>
                        <option value="18">18 month</option>
                        <option value="24">24 month</option>
                      </select>
                      <span
                        className="form-field__icon form-field__icon--fail"
                        aria-hidden="true"
                      >
                        <svg>
                          <use href="#icon-field-error"></use>
                        </svg>
                      </span>
                      <span
                        className="form-field__icon form-field__icon--success"
                        aria-hidden="true"
                      >
                        <svg>
                          <use href="#icon-field-success"></use>
                        </svg>
                      </span>
                    </div>
                    <span className="form-field__error text">Select term</span>
                  </div>

                  <div className="form-field">
                    <label className="form-field__label text" htmlFor="email">
                      Your email
                      <span className="form-field__required">*</span>
                    </label>
                    <div className="form-field__control">
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="form-field__input"
                        placeholder="test@gmail.com"
                      />
                      <span
                        className="form-field__icon form-field__icon--fail"
                        aria-hidden="true"
                      >
                        <svg>
                          <use href="#icon-field-error"></use>
                        </svg>
                      </span>
                      <span
                        className="form-field__icon form-field__icon--success"
                        aria-hidden="true"
                      >
                        <svg>
                          <use href="#icon-field-success"></use>
                        </svg>
                      </span>
                    </div>
                    <span className="form-field__error text">
                      Incorrect email address
                    </span>
                  </div>

                  <div className="form-field">
                    <label className="form-field__label text" htmlFor="dob">
                      Your date of birth
                      <span className="form-field__required">*</span>
                    </label>
                    <div className="form-field__control">
                      <input
                        type="text"
                        id="dob"
                        name="dob"
                        className="form-field__input"
                        placeholder="Select Date and Time"
                      />
                      <span
                        className="form-field__icon form-field__icon--fail"
                        aria-hidden="true"
                      >
                        <svg>
                          <use href="#icon-field-error"></use>
                        </svg>
                      </span>
                      <span
                        className="form-field__icon form-field__icon--success"
                        aria-hidden="true"
                      >
                        <svg>
                          <use href="#icon-field-success"></use>
                        </svg>
                      </span>
                    </div>
                    <span className="form-field__error text">
                      Incorrect date of birth
                    </span>
                  </div>

                  <div className="form-field">
                    <label
                      className="form-field__label text"
                      htmlFor="passportSeries"
                    >
                      Your passport series
                      <span className="form-field__required">*</span>
                    </label>
                    <div className="form-field__control">
                      <input
                        type="text"
                        id="passportSeries"
                        name="passportSeries"
                        className="form-field__input"
                        placeholder="0000"
                        maxLength="4"
                      />
                      <span
                        className="form-field__icon form-field__icon--fail"
                        aria-hidden="true"
                      >
                        <svg>
                          <use href="#icon-field-error"></use>
                        </svg>
                      </span>
                      <span
                        className="form-field__icon form-field__icon--success"
                        aria-hidden="true"
                      >
                        <svg>
                          <use href="#icon-field-success"></use>
                        </svg>
                      </span>
                    </div>
                    <span className="form-field__error text">
                      The series must be 4 digits
                    </span>
                  </div>

                  <div className="form-field">
                    <label
                      className="form-field__label text"
                      htmlFor="passportNumber"
                    >
                      Your passport number
                      <span className="form-field__required">*</span>
                    </label>
                    <div className="form-field__control">
                      <input
                        type="text"
                        id="passportNumber"
                        name="passportNumber"
                        className="form-field__input"
                        placeholder="000000"
                        maxLength="6"
                      />
                      <span
                        className="form-field__icon form-field__icon--fail"
                        aria-hidden="true"
                      >
                        <svg>
                          <use href="#icon-field-error"></use>
                        </svg>
                      </span>
                      <span
                        className="form-field__icon form-field__icon--success"
                        aria-hidden="true"
                      >
                        <svg>
                          <use href="#icon-field-success"></use>
                        </svg>
                      </span>
                    </div>
                    <span className="form-field__error text">
                      The number must be 6 digits
                    </span>
                  </div>
                </div>

                <div className="contact-form__actions">
                  <button
                    type="submit"
                    className="contact-form__submit button button_primary"
                  >
                    Continue
                  </button>
                </div>
              </form>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}
