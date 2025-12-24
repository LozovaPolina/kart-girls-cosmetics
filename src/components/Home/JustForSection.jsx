import Link from "next/link";
import React from "react";
import ProductCard from "../ProductCard/ProductCard";
import CategorySidebar from "./CategorySidebar";
import Image from "next/image";
export const products = [
  {
    id: 1,
    href: "/shop/product-default",
    title: "Poutsicle Hydrating Lip Stain",
    brand: "REVLON",
    price: 150,
    oldPrice: 200,
    isNew: true,
    discount: 15,
    images: [
      "/assets/img/home1/product-img-1.png",
      "/assets/img/home1/product-img-4.png",
    ],
    countdownEnd: "2025-01-10T23:59:59",
    rating: 5,
    reviews: 50,
  },
  {
    id: 2,
    href: "/shop/product-default",
    title: "Hydrating Waves",
    brand: "Sea Breeze",
    price: "$150.00 - $200.00",
    images: ["/assets/img/home1/product-img-4.png"],
    // sizes: ["250 ml", "500 ml", "1000 ml", "1500 ml"],
  },
  {
    id: 3,
    href: "/shop/product-default",
    title: "Organic Jojoba Blend",
    brand: "Lash Luxe",
    price: 150,
    oldPrice: 200,
    outOfStock: true,
    images: ["/assets/img/home1/product-img-5.png"],
  },
  {
    id: 6,
    href: "/shop/product-default",
    title: "Organic Jojoba Blend",
    brand: "Lash Luxe",
    price: 150,
    oldPrice: 200,
    outOfStock: true,
    images: ["/assets/img/home1/product-img-5.png"],
  },
  {
    id: 4,
    href: "/shop/product-default",
    title: "Organic Jojoba Blend",
    brand: "Lash Luxe",
    price: 150,
    oldPrice: 200,
    outOfStock: true,
    images: ["/assets/img/home1/product-img-5.png"],
  },
  {
    id: 5,
    href: "/shop/product-default",
    title: "Organic Jojoba Blend",
    brand: "Lash Luxe",
    price: 150,
    oldPrice: 200,
    outOfStock: true,
    images: ["/assets/img/home1/product-img-5.png"],
  },
];
export const categories = [
  { id: "Korean", label: "Korean Product", count: 30, active: true },
  { id: "makeup", label: "Makeup", count: 40 },
  { id: "skin-care", label: "Skin Care", count: 32 },
  { id: "personal-care", label: "Personal Care", count: 28 },
  { id: "fragrance", label: "Fragrance", count: 19 },
  { id: "health", label: "Health & Care", count: 21 },
  { id: "accessories", label: "Accessories", count: 36 },
  { id: "kids", label: "Kids & Baby", count: 55 },
  { id: "skin-care2", label: "Skin Care", count: 68 },
];

const JustForSection = () => {
  return (
    <div className="just-for-section mb-110">
      <img
        src="/assets/img/home1/icon/vector-1.svg"
        alt=""
        className="vector1"
      />
      <img
        src="/assets/img/home1/icon/vector-2.svg"
        alt=""
        className="vector2"
      />
      <div className="container">
        <div className="section-title2 style-2">
          <h3>Just For You</h3>
          <div className="all-product hover-underline">
            <Link legacyBehavior href="/shop">
              <a>
                *View All Product
                <svg
                  width={33}
                  height={13}
                  viewBox="0 0 33 13"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M25.5083 7.28L0.491206 7.25429C0.36093 7.25429 0.23599 7.18821 0.143871 7.0706C0.0517519 6.95299 0 6.79347 0 6.62714C0 6.46081 0.0517519 6.3013 0.143871 6.18369C0.23599 6.06607 0.36093 6 0.491206 6L25.5088 6.02571C25.6391 6.02571 25.764 6.09179 25.8561 6.2094C25.9482 6.32701 26 6.48653 26 6.65286C26 6.81919 25.9482 6.9787 25.8561 7.09631C25.764 7.21393 25.6386 7.28 25.5083 7.28Z" />
                  <path d="M33.0001 6.50854C29.2204 7.9435 24.5298 10.398 21.623 13L23.9157 6.50034L21.6317 0C24.5358 2.60547 29.2224 5.06539 33.0001 6.50854Z" />
                </svg>
              </a>
            </Link>
          </div>
        </div>
        <div className="row gy-4 justify-content-center">
          <div className="col-lg-3">
            <CategorySidebar categories={categories} />
            <div className="offer-img hover-img">
              <img src="/assets/img/home1/offer-img.png" alt="" />
              <div className="discount-buy">
                <div className="discount">
                  <Image
                    width={65}
                    height={65}
                    src="/assets/img/home1/discount.png"
                    alt=""
                  />
                  <h6>
                    30% <br />
                    <span>off</span>
                  </h6>
                </div>
                <Link legacyBehavior href="/shop">
                  <a className="buy-btn hover-btn4">*Buy Now*</a>
                </Link>
              </div>
            </div>
          </div>
          <div className="col-lg-9">
            <div className="tab-content" id="v-pills-tabContent">
              <div
                className="tab-pane fade show active"
                id="v-Korean"
                role="tabpanel"
                aria-labelledby="v-Korean-tab"
              >
                <div className="row gy-4">
                  <div className="row gy-4">
                    {products.map((p) => (
                      <ProductCard key={p.id} {...p} />
                    ))}
                  </div>
                </div>
              </div>
              <div
                className="tab-pane fade"
                id="v-makeup"
                role="tabpanel"
                aria-labelledby="v-makeup-tab"
              >
                <div className="row gy-4">
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img double-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-7.png"
                              alt=""
                              className="img1"
                            />
                            <img
                              src="/assets/img/home1/product-img-22.png"
                              alt=""
                              className="img2"
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Youthful Renewal Formula
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Crystal Gleam</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-8.png"
                              alt=""
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">Vivid Eye Pencil</a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>REVLON</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img double-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-9.png"
                              alt=""
                              className="img1"
                            />
                            <img
                              src="/assets/img/home1/product-img-21.png"
                              alt=""
                              className="img2"
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Firming Night Cream
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Crystal</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-10.png"
                              alt=""
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Brightening Cream Complex
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Radiant</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img double-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-11.png"
                              alt=""
                              className="img1"
                            />
                            <img
                              src="/assets/img/home1/product-img-14.png"
                              alt=""
                              className="img2"
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Age-Defying Miracle
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Radiance</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-12.png"
                              alt=""
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Oil-Control Pressed
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Whispering</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="tab-pane fade"
                id="v-skin-care"
                role="tabpanel"
                aria-labelledby="v-skin-care-tab"
              >
                <div className="row gy-4">
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img double-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-7.png"
                              alt=""
                              className="img1"
                            />
                            <img
                              src="/assets/img/home1/product-img-22.png"
                              alt=""
                              className="img2"
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Youthful Renewal Formula
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Crystal Gleam</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-8.png"
                              alt=""
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">Vivid Eye Pencil</a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>REVLON</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img double-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-9.png"
                              alt=""
                              className="img1"
                            />
                            <img
                              src="/assets/img/home1/product-img-21.png"
                              alt=""
                              className="img2"
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Firming Night Cream
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Crystal</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-10.png"
                              alt=""
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Brightening Cream Complex
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Radiant</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img double-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-11.png"
                              alt=""
                              className="img1"
                            />
                            <img
                              src="/assets/img/home1/product-img-14.png"
                              alt=""
                              className="img2"
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Age-Defying Miracle
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Radiance</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-12.png"
                              alt=""
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Oil-Control Pressed
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Whispering</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="tab-pane fade"
                id="v-personal-care"
                role="tabpanel"
                aria-labelledby="v-personal-care-tab"
              >
                <div className="row gy-4">
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img double-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-7.png"
                              alt=""
                              className="img1"
                            />
                            <img
                              src="/assets/img/home1/product-img-22.png"
                              alt=""
                              className="img2"
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Youthful Renewal Formula
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Crystal Gleam</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-8.png"
                              alt=""
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">Vivid Eye Pencil</a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>REVLON</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img double-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-9.png"
                              alt=""
                              className="img1"
                            />
                            <img
                              src="/assets/img/home1/product-img-21.png"
                              alt=""
                              className="img2"
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Firming Night Cream
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Crystal</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-10.png"
                              alt=""
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Brightening Cream Complex
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Radiant</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img double-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-11.png"
                              alt=""
                              className="img1"
                            />
                            <img
                              src="/assets/img/home1/product-img-14.png"
                              alt=""
                              className="img2"
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Age-Defying Miracle
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Radiance</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-12.png"
                              alt=""
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Oil-Control Pressed
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Whispering</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="tab-pane fade"
                id="v-fragrance"
                role="tabpanel"
                aria-labelledby="v-fragrance-tab"
              >
                <div className="row gy-4">
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img double-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-7.png"
                              alt=""
                              className="img1"
                            />
                            <img
                              src="/assets/img/home1/product-img-22.png"
                              alt=""
                              className="img2"
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Youthful Renewal Formula
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Crystal Gleam</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-8.png"
                              alt=""
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">Vivid Eye Pencil</a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>REVLON</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img double-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-9.png"
                              alt=""
                              className="img1"
                            />
                            <img
                              src="/assets/img/home1/product-img-21.png"
                              alt=""
                              className="img2"
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Firming Night Cream
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Crystal</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-10.png"
                              alt=""
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Brightening Cream Complex
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Radiant</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img double-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-11.png"
                              alt=""
                              className="img1"
                            />
                            <img
                              src="/assets/img/home1/product-img-14.png"
                              alt=""
                              className="img2"
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Age-Defying Miracle
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Radiance</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-12.png"
                              alt=""
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Oil-Control Pressed
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Whispering</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="tab-pane fade"
                id="v-health"
                role="tabpanel"
                aria-labelledby="v-health-tab"
              >
                <div className="row gy-4">
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img double-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-7.png"
                              alt=""
                              className="img1"
                            />
                            <img
                              src="/assets/img/home1/product-img-22.png"
                              alt=""
                              className="img2"
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Youthful Renewal Formula
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Crystal Gleam</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-8.png"
                              alt=""
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">Vivid Eye Pencil</a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>REVLON</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img double-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-9.png"
                              alt=""
                              className="img1"
                            />
                            <img
                              src="/assets/img/home1/product-img-21.png"
                              alt=""
                              className="img2"
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Firming Night Cream
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Crystal</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-10.png"
                              alt=""
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Brightening Cream Complex
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Radiant</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img double-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-11.png"
                              alt=""
                              className="img1"
                            />
                            <img
                              src="/assets/img/home1/product-img-14.png"
                              alt=""
                              className="img2"
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Age-Defying Miracle
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Radiance</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-12.png"
                              alt=""
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Oil-Control Pressed
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Whispering</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="tab-pane fade"
                id="v-accessories"
                role="tabpanel"
                aria-labelledby="v-accessories-tab"
              >
                <div className="row gy-4">
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img double-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-7.png"
                              alt=""
                              className="img1"
                            />
                            <img
                              src="/assets/img/home1/product-img-22.png"
                              alt=""
                              className="img2"
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Youthful Renewal Formula
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Crystal Gleam</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-8.png"
                              alt=""
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">Vivid Eye Pencil</a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>REVLON</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img double-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-9.png"
                              alt=""
                              className="img1"
                            />
                            <img
                              src="/assets/img/home1/product-img-21.png"
                              alt=""
                              className="img2"
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Firming Night Cream
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Crystal</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-10.png"
                              alt=""
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Brightening Cream Complex
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Radiant</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img double-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-11.png"
                              alt=""
                              className="img1"
                            />
                            <img
                              src="/assets/img/home1/product-img-14.png"
                              alt=""
                              className="img2"
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Age-Defying Miracle
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Radiance</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-12.png"
                              alt=""
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Oil-Control Pressed
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Whispering</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="tab-pane fade"
                id="v-kids"
                role="tabpanel"
                aria-labelledby="v-kids-tab"
              >
                <div className="row gy-4">
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img double-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-7.png"
                              alt=""
                              className="img1"
                            />
                            <img
                              src="/assets/img/home1/product-img-22.png"
                              alt=""
                              className="img2"
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Youthful Renewal Formula
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Crystal Gleam</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-8.png"
                              alt=""
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">Vivid Eye Pencil</a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>REVLON</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img double-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-9.png"
                              alt=""
                              className="img1"
                            />
                            <img
                              src="/assets/img/home1/product-img-21.png"
                              alt=""
                              className="img2"
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Firming Night Cream
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Crystal</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-10.png"
                              alt=""
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Brightening Cream Complex
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Radiant</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img double-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-11.png"
                              alt=""
                              className="img1"
                            />
                            <img
                              src="/assets/img/home1/product-img-14.png"
                              alt=""
                              className="img2"
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Age-Defying Miracle
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Radiance</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-12.png"
                              alt=""
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Oil-Control Pressed
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Whispering</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="tab-pane fade"
                id="v-skin-care2"
                role="tabpanel"
                aria-labelledby="v-skin-care2-tab"
              >
                <div className="row gy-4">
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img double-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-7.png"
                              alt=""
                              className="img1"
                            />
                            <img
                              src="/assets/img/home1/product-img-22.png"
                              alt=""
                              className="img2"
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Youthful Renewal Formula
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Crystal Gleam</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-8.png"
                              alt=""
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">Vivid Eye Pencil</a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>REVLON</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img double-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-9.png"
                              alt=""
                              className="img1"
                            />
                            <img
                              src="/assets/img/home1/product-img-21.png"
                              alt=""
                              className="img2"
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Firming Night Cream
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Crystal</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-10.png"
                              alt=""
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Brightening Cream Complex
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Radiant</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img double-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-11.png"
                              alt=""
                              className="img1"
                            />
                            <img
                              src="/assets/img/home1/product-img-14.png"
                              alt=""
                              className="img2"
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Age-Defying Miracle
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Radiance</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="product-card style-2 hover-btn">
                      <div className="product-card-img">
                        <Link legacyBehavior href="/shop/product-default">
                          <a>
                            <img
                              src="/assets/img/home1/product-img-12.png"
                              alt=""
                            />
                            <div className="batch">
                              <span>-15%</span>
                            </div>
                          </a>
                        </Link>
                        <div className="overlay">
                          <div className="cart-area">
                            <Link legacyBehavior href="/shop/cart">
                              <a className="hover-btn3 add-cart-btn">
                                <i className="bi bi-bag-check" /> Add To Cart
                              </a>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="product-card-content">
                        <h6>
                          <Link legacyBehavior href="/shop/product-default">
                            <a className="hover-underline">
                              Oil-Control Pressed
                            </a>
                          </Link>
                        </h6>
                        <p>
                          <Link legacyBehavior href="/shop">
                            <a>Whispering</a>
                          </Link>
                        </p>
                        <p className="price">
                          $150.00 <del>$200.00</del>
                        </p>
                        <div className="rating">
                          <ul>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                            <li>
                              <i className="bi bi-star-fill" />
                            </li>
                          </ul>
                          <span>(50)</span>
                        </div>
                      </div>
                      <span className="for-border" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JustForSection;
