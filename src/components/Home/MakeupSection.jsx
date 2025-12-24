import Link from "next/link";
import React from "react";

const MakeupSection = () => {
  return (
    <div className="makeup-section mb-110">
      <div className="container">
        <div className="makeup-top-item">
          <div className="row align-items-center justify-content-center g-0 gy-4">
            <div className="col-lg-6">
              <div className="makeup-content">
                <h2>
                  Welcome to{" "}
                  <span className="color-green">Beauty Room Shop</span> — where
                  professional care meets everyday comfort.
                </h2>
                <p>
                  We carefully select products that truly work: creams, gels,
                  pedicure and manicure essentials designed both for beauty
                  professionals and for anyone who loves taking care of
                  themselves at home.
                </p>
                <Link legacyBehavior href="/shop">
                  <a className="primary-btn1 style-2 hover-btn3">
                    *Learn more*
                  </a>
                </Link>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="makeup-img hover-img">
                <img src="/assets/img/home1/makeup-img1.png" alt="" />
              </div>
            </div>
          </div>
        </div>
        <div className="row align-items-center justify-content-center g-0 gy-4">
          <div className="col-lg-6 ">
            <div className="makeup-img hover-img">
              <img src="/assets/img/home1/makeup-img2.png" alt="" />
            </div>
          </div>
          <div className="col-lg-6 ">
            <div className="makeup-content">
              <span className="span">PROFESSIONAL CARE</span>
              <h2>
                Beauty Products You Can{" "}
                <span className="color-green">Trust</span>.
              </h2>
              <p>
                Whatever your summer looks like, bring your own heat with up to
                25% off Lumin Brand.Pellentesque ipsum dui, laoreet vitae ex in,
                pellentesque aliquam leo.
              </p>
              <Link legacyBehavior href="/shop">
                <a className="primary-btn1 style-2 hover-btn3">*Shop now*</a>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MakeupSection;
