import Image from "next/image";
import Link from "next/link";
import React from "react";
import logo from "../../public/assets/img/home1/logo.png";
const Footer = () => {
  return (
    <footer className="footer-section ">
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
            <div className="col-lg-5 col-md-4 col-sm-6">
              <div className="footer-widget">
                <Image className="w-auto mb-20" height={84} src={logo} />
                <h6 className="mb-30">
                  Shop — where professional care meets everyday comfort.
                </h6>
                <h4 className="mb-10">Join our email list</h4>
                <p>
                  Get exclusive deals and early access <br /> to new products
                </p>
                <form>
                  <div className="from-inner  ">
                    <input
                      style={{ background: "transparent !important" }}
                      type="email"
                      className=" border-bottom border-dark"
                      placeholder="Email Address"
                    />
                    <button
                      type="submit"
                      style={{ background: "transparent !important" }}
                      className="from-arrow border-bottom border-dark"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={18}
                        height={11}
                        viewBox="0 0 18 11"
                      >
                        <path d="M16.4587 5.76798H1.12214C0.796856 5.76798 0.533569 5.50447 0.533569 5.17891C0.533569 4.85335 0.796856 4.58984 1.12214 4.58984H16.4587C16.784 4.58984 17.0473 4.85335 17.0473 5.17891C17.0473 5.50447 16.784 5.76798 16.4587 5.76798Z" />
                        <path d="M12.1134 10.3617C11.9395 10.3617 11.7677 10.2852 11.6515 10.1383C11.4499 9.88302 11.493 9.51269 11.7481 9.31084L13.5789 7.86173L16.5198 5.23489L11.6621 1.03484C11.4161 0.82199 11.389 0.450092 11.6013 0.203862C11.814 -0.0423681 12.1864 -0.069072 12.4316 0.142992L17.7958 4.78131C17.9241 4.89205 17.9983 5.05267 17.9999 5.22271C18.001 5.39236 17.9296 5.55416 17.8033 5.66687L14.3354 8.76301L12.4783 10.2349C12.37 10.3205 12.2409 10.3617 12.1134 10.3617Z" />
                      </svg>
                    </button>
                  </div>
                </form>
              </div>
            </div>
            <div className="col-lg-2 col-md-4 col-sm-6 d-flex  justify-content-lg-center justify-content-md-start justify-content-sm-end">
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
