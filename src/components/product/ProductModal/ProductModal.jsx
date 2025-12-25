import QuantityCounter from "@/src/uitils/QuantityCounter";
import Link from "next/link";
import React from "react";
import PaymentMethods from "../PaymentMethods/PaymentMethods";
import ShippingInfo from "../ShippingInfo/ShippingInfo";
import ProductWishlistButton from "../ProductWishlistButton/ProductWishlistButton";

function ProductModal({ id }) {
  return (
    <div className="modal product-view-modal" id={`product-view-${id}`}>
      <div className="modal-dialog modal-xl modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-body">
            <div className="close-btn" data-bs-dismiss="modal"></div>
            <div className="shop-details-top-section">
              <div className="row gy-4">
                <div className="col-lg-6">
                  <div className="shop-details-img">
                    <div className="tab-content" id="view-tabContent">
                      <div
                        className="tab-pane fade show active"
                        id="view-pills-img1"
                        role="tabpanel"
                      >
                        <div className="shop-details-tab-img">
                          <img
                            src="/assets/img/inner-page/shop-details-tab-img1.png"
                            alt=""
                          />
                        </div>
                      </div>
                      <div
                        className="tab-pane fade"
                        id="view-pills-img2"
                        role="tabpanel"
                      >
                        <div className="shop-details-tab-img">
                          <img
                            src="/assets/img/inner-page/shop-details-tab-img2.png"
                            alt=""
                          />
                        </div>
                      </div>
                      <div
                        className="tab-pane fade"
                        id="view-pills-img3"
                        role="tabpanel"
                      >
                        <div className="shop-details-tab-img">
                          <img
                            src="/assets/img/inner-page/shop-details-tab-img3.png"
                            alt=""
                          />
                        </div>
                      </div>
                      <div
                        className="tab-pane fade"
                        id="view-pills-img4"
                        role="tabpanel"
                      >
                        <div className="shop-details-tab-img">
                          <img
                            src="/assets/img/inner-page/shop-details-tab-img4.png"
                            alt=""
                          />
                        </div>
                      </div>
                    </div>
                    <div
                      className="nav nav-pills"
                      id="view-tab"
                      role="tablist"
                      aria-orientation="vertical"
                    >
                      <button
                        className="nav-link active"
                        id="view-pills-img1-tab"
                        data-bs-toggle="pill"
                        data-bs-target="#view-pills-img1"
                        type="button"
                        role="tab"
                        aria-controls="view-pills-img1"
                        aria-selected="true"
                      >
                        <img
                          src="/assets/img/inner-page/shop-details-nav-img1.png"
                          alt=""
                        />
                      </button>
                      <button
                        className="nav-link"
                        id="view-pills-img2-tab"
                        data-bs-toggle="pill"
                        data-bs-target="#view-pills-img2"
                        type="button"
                        role="tab"
                        aria-controls="view-pills-img2"
                        aria-selected="false"
                      >
                        <img
                          src="/assets/img/inner-page/shop-details-nav-img2.png"
                          alt=""
                        />
                      </button>
                      <button
                        className="nav-link"
                        id="view-pills-img3-tab"
                        data-bs-toggle="pill"
                        data-bs-target="#view-pills-img3"
                        type="button"
                        role="tab"
                        aria-controls="view-pills-img3"
                        aria-selected="false"
                      >
                        <img
                          src="/assets/img/inner-page/shop-details-nav-img3.png"
                          alt=""
                        />
                      </button>
                      <button
                        className="nav-link"
                        id="view-pills-img4-tab"
                        data-bs-toggle="pill"
                        data-bs-target="#view-pills-img4"
                        type="button"
                        role="tab"
                        aria-controls="view-pills-img4"
                        aria-selected="false"
                      >
                        <img
                          src="/assets/img/inner-page/shop-details-nav-img4.png"
                          alt=""
                        />
                      </button>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="shop-details-content">
                    <h1>Poutsicle Hydrating Lip Stain.</h1>
                    <div className="rating-review">
                      <div className="rating">
                        <div className="star">
                          <i className="bi bi-star-fill" />
                          <i className="bi bi-star-fill" />
                          <i className="bi bi-star-fill" />
                          <i className="bi bi-star-fill" />
                          <i className="bi bi-star-fill" />
                        </div>
                        <p>(50 customer review)</p>
                      </div>
                    </div>
                    <p>
                      Aptent taciti sociosqu ad litora torquent per conubia
                      nostra, per inceptos only placerat felis non
                      aliquam.Mauris nec justo vitae ante auctor tol euismod sit
                      amet Praesent commodo at massa eget suscipit. Utani vitae
                      enim velit.
                    </p>
                    <div className="price-area">
                      <p className="price">
                        $150.00 <del>$200.00</del>
                      </p>
                    </div>
                    <div className="quantity-color-area">
                      <div className="quantity-color">
                        <h6 className="widget-title">Quantity</h6>
                        <QuantityCounter />
                      </div>
                    </div>
                    <div className="shop-details-btn">
                      <Link legacyBehavior href="/shop">
                        <a className="primary-btn1 hover-btn3">*Buy Now*</a>
                      </Link>
                      <Link legacyBehavior href="/shop/cart">
                        <a className="primary-btn1 style-3 hover-btn4">
                          *Add to Cart*
                        </a>
                      </Link>
                    </div>
                    <div className="product-info">
                      <ul className="product-info-list">
                        <li>
                          {" "}
                          <span>SKU:</span> 9852410
                        </li>
                        <li>
                          {" "}
                          <span>Brand:</span>{" "}
                          <Link legacyBehavior href="/shop">
                            <a>Chanel</a>
                          </Link>
                        </li>
                        <li>
                          {" "}
                          <span>Category:</span>{" "}
                          <Link legacyBehavior href="/shop">
                            <a>Body</a>
                          </Link>
                          ,{" "}
                          <Link legacyBehavior href="/shop">
                            <a>Face</a>
                          </Link>
                        </li>
                      </ul>
                    </div>
                    <PaymentMethods />

                    <ShippingInfo />

                    <ProductWishlistButton />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductModal;
