import Button from "@/src/shared/Button";
import Link from "next/link";
import React from "react";

function OfferBanner() {
  return (
    <div className="offer-banner mb-110">
      <div className="container">
        <div className="row gy-4">
          <div className="col-lg-6">
            <div className="offer-banner-right hover-img">
              <img src="/assets/img/home1/offer-banner-left.png" alt="" />
              <div
                style={{
                  right: 1,
                }}
                className="offer-banner-right-content"
              >
                <h5 className="color-white ">Limited Offer</h5>
                <h5 className="color-white ">Get</h5>
                <h4 className="color-green">
                  30% <span className="color-white "> off</span>
                </h4>
                <div className="mb-45"></div>
                <Button variant="white" href="/shop">
                  *Buy Now*
                </Button>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="offer-banner-right hover-img">
              <img src="/assets/img/home1/offer-banner-right.png" alt="" />
              <div className="offer-banner-right-content">
                <h5>All Makeup Product</h5>
                <h4 className="color-white">
                  30% <span className="color-black"> off</span>
                </h4>
                <p>
                  Exlusive Deals For <br /> A Limited Time
                </p>
                <Button href="/shop">*Buy Now*</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OfferBanner;
