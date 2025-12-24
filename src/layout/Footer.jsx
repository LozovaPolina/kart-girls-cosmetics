import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <footer className="footer-section">
      <img
        src="/assets/img/home1/icon/vector-2.svg"
        alt=""
        className="vector1"
      />
      <img
        src="/assets/img/home1/icon/banner-vector1.svg"
        alt=""
        className="vector2"
      />
      <img
        src="/assets/img/home1/icon/vector-4.svg"
        alt=""
        className="vector3"
      />
      <div className="container">
        <div className="footer-top">
          <div className="row g-lg-4 gy-5 justify-content-center">
            <div className="col-lg-3 col-md-4 col-sm-6">
              <div className="footer-widget">
                <h3>
                  Want{" "}
                  <span>
                    to Take <br />
                  </span>{" "}
                  Beauty Product <span>off our Shop</span>?
                </h3>
                <Link legacyBehavior href="/shop">
                  <a className="primary-btn1 hover-btn3">*Shop Now*</a>
                </Link>
              </div>
            </div>
            <div className="col-lg-2 col-md-4 col-sm-6 d-flex justify-content-lg-start justify-content-sm-end">
              <div className="footer-widget">
                <div className="widget-title">
                  <h5>Support</h5>
                </div>
                <ul className="widget-list">
                  <li>
                    <Link legacyBehavior href="/contact">
                      <a>Help &amp; Contact Us</a>
                    </Link>
                  </li>
                  <li>
                    <a href="#">Return &amp; Refunds</a>
                  </li>
                  <li>
                    <Link legacyBehavior href="/shop">
                      <a>Online Stores</a>
                    </Link>
                  </li>
                  <li>
                    <a href="#">Privacy Policy</a>
                  </li>
                  <li>
                    <Link legacyBehavior href="/my-account">
                      <a>Profile</a>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-2 col-md-4 col-sm-6 d-flex justify-content-lg-center justify-content-md-end">
              <div className="footer-widget">
                <div className="widget-title">
                  <h5>Company</h5>
                </div>
                <ul className="widget-list">
                  <li>
                    <Link legacyBehavior href="/about-us">
                      <a>What we do</a>
                    </Link>
                  </li>
                  <li>
                    <Link legacyBehavior href="/gift-card">
                      <a>Gift Offers</a>
                    </Link>
                  </li>
                  <li>
                    <Link legacyBehavior href="/blog-grid">
                      <a>Latest Posts</a>
                    </Link>
                  </li>
                  <li>
                    <Link legacyBehavior href="/faq">
                      <a>F.A.Q</a>
                    </Link>
                  </li>
                  <li>
                    <Link legacyBehavior href="/our-brand">
                      <a>Our Brand</a>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-2 col-md-4 col-sm-6 d-flex justify-content-lg-center justify-content-md-start justify-content-sm-end">
              <div className="footer-widget">
                <div className="widget-title">
                  <h5>Category</h5>
                </div>
                <ul className="widget-list">
                  <li>
                    <Link legacyBehavior href="/shop">
                      <a>Bath &amp; Body</a>
                    </Link>
                  </li>
                  <li>
                    <Link legacyBehavior href="/shop">
                      <a>Skin Care</a>
                    </Link>
                  </li>
                  <li>
                    <Link legacyBehavior href="/shop">
                      <a>Hair Care</a>
                    </Link>
                  </li>
                  <li>
                    <Link legacyBehavior href="/shop">
                      <a>Kids &amp; Baby</a>
                    </Link>
                  </li>
                  <li>
                    <Link legacyBehavior href="/shop">
                      <a>Fragrance</a>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-6 d-flex justify-content-lg-end justify-content-md-center">
              <div className="footer-widget">
                <div className="widget-title style-2">
                  <h5>Contact</h5>
                </div>
                <ul className="widget-list">
                  <li>
                    <Link legacyBehavior href="/shop">
                      <a>+1 333 333 33 33</a>
                    </Link>
                  </li>
                  <li>
                    <Link legacyBehavior href="/shop">
                      <a>beautykart@gmail.com </a>
                    </Link>
                  </li>
                  <li>
                    <Link legacyBehavior href="/shop">
                      <a>Road-03, House-123/124,New York.</a>
                    </Link>
                  </li>
                </ul>

                <div className="app-store"></div>
                <div className="payment-gateway">
                  <p>Secured Payment Gateways</p>
                  <div className="icons">
                    <img src="/assets/img/home1/icon/visa.png" alt="" />
                    <img src="/assets/img/home1/icon/mastercard.png" alt="" />
                    <img
                      src="/assets/img/home1/icon/american-express.png"
                      alt=""
                    />
                    <img src="/assets/img/home1/icon/maestro.png" alt="" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="row">
            <div className="col-lg-12 d-flex flex-md-row flex-column align-items-center justify-content-md-between justify-content-center flex-wrap gap-3">
              <div className="footer-left">
                <p>
                  © 2025 BeautyRoom Store | Design By
                  <a href="https://roxensoft.com/en"> RoxenSoft</a>
                </p>
              </div>
              <div className="footer-logo">
                {/* <Link legacyBehavior href="/">
                  <a>
                    <img src="/assets/img/logo.svg" alt="" />
                  </a>
                </Link> */}
              </div>
              <div className="footer-contact">
                <div className="icons d-flex gap-3">
                  <img src="/assets/img/home1/icon/visa.png" alt="" />
                  <img src="/assets/img/home1/icon/mastercard.png" alt="" />
                  <img
                    src="/assets/img/home1/icon/american-express.png"
                    alt=""
                  />
                  <img src="/assets/img/home1/icon/maestro.png" alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
