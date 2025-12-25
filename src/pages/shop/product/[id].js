import React, { useEffect, useState } from "react";
import Link from "next/link";
import NewestProduct from "@/src/components/Home/NewestProduct";
import GiftSection from "@/src/components/common/GiftSection";
import useMagneticHover from "@/src/hooks/useMagneticHover";
import QuantityCounter from "@/src/uitils/QuantityCounter";
import ProductImageGallery from "@/src/components/product/ProductImageGallery/ProductImageGallery";
import PaymentMethods from "@/src/components/product/PaymentMethods/PaymentMethods";
import ShippingInfo from "@/src/components/product/ShippingInfo/ShippingInfo";
import ProductTabButton from "@/src/components/product/ProductTabButton/ProductTabButton";
import ProductComment from "@/src/components/product/ProductComment/ProductComment";
import ProductReviewForm from "@/src/components/product/ProductReviewForm/ProductReviewForm";
import ProductWishlistButton from "@/src/components/product/ProductWishlistButton/ProductWishlistButton";

const ProductDefaultPage = () => {
  useMagneticHover();

  return (
    <>
      <div className="shop-details-top-section mt-110 mb-110">
        <div className="container-xl container-fluid-lg container">
          <div className="row gy-5">
            <div className="col-lg-6">
              <ProductImageGallery />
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
                    <p>
                      <a href="#reviews">(50 customer review)</a>
                    </p>
                  </div>
                </div>
                <p>
                  Aptent taciti sociosqu ad litora torquent per conubia nostra,
                  per inceptos only placerat felis non aliquam.Mauris nec justo
                  vitae ante auctor tol euismod sit amet Praesent commodo at
                  massa eget suscipit. Utani vitae enim velit.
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
                  <Link legacyBehavior href="/shop/cart">
                    <a className="primary-btn1 hover-btn3">*Add to Cart*</a>
                  </Link>
                  <Link legacyBehavior href="/checkout">
                    <a className="primary-btn1 style-3 hover-btn4">*Buy Now*</a>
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
      <div className="shop-details-description mb-110" id="reviews">
        <div className="container-xl container-lg-fluid container">
          <div className="row">
            <div className="col-12">
              <div className="shop-details-description-nav mb-50">
                <nav>
                  <div className="nav nav-tabs" id="nav-tab" role="tablist">
                    <ProductTabButton
                      id="nav-description-tab"
                      target="#nav-description"
                      active
                    >
                      Description
                    </ProductTabButton>

                    <ProductTabButton id="how-to-use-tab" target="#how-to-use">
                      How to Use
                    </ProductTabButton>

                    <ProductTabButton
                      id="ingredients-tab"
                      target="#ingredients"
                    >
                      Ingredients List
                    </ProductTabButton>

                    <ProductTabButton
                      id="nav-reviews-tab"
                      target="#nav-reviews"
                    >
                      Reviews (15)
                    </ProductTabButton>
                  </div>
                </nav>
              </div>
              <div className="shop-details-description-tab">
                <div className="tab-content" id="nav-tabContent">
                  <div
                    className="tab-pane fade show active"
                    id="nav-description"
                    role="tabpanel"
                    aria-labelledby="nav-description-tab"
                  >
                    <div className="col-sm-9 col-12">
                      Antiseptic soap cleans and prepares the foot for the
                      professional pedicure treatment. Also suitable for daily
                      use at home to prevent odors and maintain foot hygiene.Do
                      not use this product if you are sensitive to any of its
                      ingredients, In case any sensitive reactions appear
                      following its application stop using and consult with a
                      physician. Do not swallow, avoid contact with eyes, keep
                      away from children.
                    </div>
                  </div>
                  <div
                    className="tab-pane fade"
                    id="how-to-use"
                    role="tabpanel"
                    aria-labelledby="how-to-use-tab"
                  >
                    <div className="addithonal-information">How to Use</div>
                  </div>
                  <div
                    className="tab-pane fade"
                    id="ingredients"
                    role="tabpanel"
                    aria-labelledby="ingredients-tab"
                  >
                    <div className="addithonal-information">
                      Ingredients List
                    </div>
                  </div>

                  <div
                    className="tab-pane fade"
                    id="nav-reviews"
                    role="tabpanel"
                    aria-labelledby="nav-reviews-tab"
                  >
                    <div className="review-area">
                      <div className="row">
                        <div className="col-lg-7">
                          <div className="comment-section style-2">
                            <div className="comment-title">
                              <h3>Review (02) :</h3>
                            </div>
                            <ul className="author-comment mb-100">
                              <ProductComment></ProductComment>
                              <ProductComment></ProductComment>
                            </ul>
                          </div>
                        </div>
                        <div className="col-lg-5">
                          <ProductReviewForm />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <NewestProduct />
      <GiftSection />
    </>
  );
};

export default ProductDefaultPage;
