import Link from "next/link";
import React from "react";

function GiftSection() {
  return (
    <div className="gift-section">
      {/* <img
        src="/assets/img/home1/gift-card-img1.png"
        alt=""
        className="gift-img1"
      />
      <img
        src="/assets/img/home1/gift-card-img2.png"
        alt=""
        className="gift-img2"
      /> */}
      <div className="container-lg container-fluid">
        <div className="gift-wrapper">
          <h5>BEAUTYROOM fULL ACCESS</h5>
          <div className="gift-card-content">
            <p>Upload your certificate to access professional products.</p>
          </div>
          <Link legacyBehavior href="/gift-card">
            <a className="primary-btn1 hover-btn3">**Upload**</a>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default GiftSection;
