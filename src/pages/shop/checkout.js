import GiftSection from "@/src/components/common/GiftSection";
import ProductViewModal from "@/src/components/common/ProductViewModal";
import React, { useState } from "react";
import Link from "next/link";
import SelectComponent from "@/src/components/common/SelectComponent";
import QuantityCounter from "@/src/uitils/QuantityCounter";
import AccordionItem from "@/src/components/AccordionItem/AccordionItem";
const Checkout = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleToggle = (index) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  return (
    <>
      <div className="checkout-section  mb-110">
        <div className="row gy-5 ">
          <div className="col-12 pt-40 col-lg-6 bg-white d-flex justify-content-end">
            <div style={{ maxWidth: "600px" }} className="content-wrap">
              <h3 className="mb-30">Contact information</h3>
              <form>
                <div className="row mb-20">
                  <h4>Your contacts</h4>
                  <div className="col-lg-6">
                    <div className="form-inner">
                      <label>First Name</label>
                      <input type="text" name="fname" placeholder="Polina" />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="form-inner">
                      <label>Last Name</label>
                      <input type="text" name="fname" placeholder="Lozova" />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="form-inner">
                      <label>Email</label>
                      <input
                        type="text"
                        name="fname"
                        placeholder="exemple@emaill.com"
                      />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="form-inner">
                      <label>Phone Number*</label>
                      <input
                        type="text"
                        name="fname"
                        placeholder="+1 98 65 78 78"
                      />
                    </div>
                  </div>
                  <div className="faq-section mt-25 mb-35 ">
                    <div className="faq-content">
                      <div className="accordion">
                        <AccordionItem
                          index={1}
                          title={"Company information (optional)"}
                          accordionId={"accordion_form"}
                          isOpen={activeIndex === 1}
                          onToggle={handleToggle}
                          contentClassName="px-0"
                          titleClassName="checkout-title"
                        >
                          <div className="row">
                            <div className="col-12">
                              <div className="form-inner">
                                <label>Company Name (optional)</label>
                                <input
                                  type="text"
                                  name="fname"
                                  placeholder="Beauty Expert Group"
                                />
                              </div>
                            </div>
                            <div className="col-lg-6">
                              <div className="form-inner">
                                <label>ID / VAT Number (optional)</label>
                                <input
                                  type="text"
                                  name="fname"
                                  placeholder="House and street name"
                                />
                              </div>
                            </div>
                            <div className="col-lg-6">
                              <div className="form-inner">
                                <label>EORI Number (optional)</label>
                                <input
                                  type="text"
                                  name="fname"
                                  placeholder="PL2118383472"
                                />
                              </div>
                            </div>
                          </div>
                        </AccordionItem>
                      </div>
                    </div>
                  </div>
                  <h4>Delivery address</h4>
                  <div className="col-12">
                    <div className="form-inner">
                      <label>Country / Region</label>
                      <input
                        type="text"
                        name="fname"
                        placeholder="Your country name"
                      />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="form-inner">
                      <label>City</label>
                      <input
                        type="text"
                        name="fname"
                        placeholder="House and street name"
                      />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="form-inner">
                      <label>Address</label>
                      <input
                        type="text"
                        name="fname"
                        placeholder="House and street name"
                      />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="form-inner">
                      <label>House/Apartment Number*</label>
                      <input type="text" name="fname" placeholder="15A" />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="form-inner">
                      <label>Postal Code*</label>
                      <input type="text" name="fname" placeholder="30-123" />
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-inner">
                      <textarea
                        name="message"
                        placeholder="Order Notes (Optional)"
                        rows={3}
                        defaultValue={""}
                      />
                    </div>
                  </div>
                </div>
                <button type="submit" className="primary-btn1  hover-btn3">
                  Product Checkout
                </button>
              </form>
            </div>
          </div>

          <div className="col-12 pt-40 col-lg-6  bg-beige d-flex justify-content-start">
            <div className="content-wrap">
              <div className="order-summary-wrapper">
                {" "}
                <div
                  style={{ maxWidth: "600px" }}
                  className="added-product-summary mb-30"
                >
                  <h5>Order Summary</h5>
                  <ul className="added-products ">
                    <li className="single-product">
                      <div className="product-area">
                        <div className="product-img">
                          <img
                            src="/assets/img/inner-page/checkout-product-img1.png"
                            alt=""
                          />
                        </div>
                        <div className="product-info">
                          <h5>
                            <a href="#">Brand new Nail Polish</a>
                          </h5>
                          {/* <div className="product-total">
                            <QuantityCounter />
                            <strong>
                              {" "}
                              <i className="bi bi-x-lg px-2" />
                              <span className="product-price">$39.00</span>
                            </strong>
                          </div> */}
                        </div>
                      </div>
                      <div className="">
                        <span className="product-price">$39.00</span>
                      </div>
                    </li>
                    <li className="single-product">
                      <div className="product-area">
                        <div className="product-img">
                          <img
                            src="/assets/img/inner-page/checkout-product-img1.png"
                            alt=""
                          />
                        </div>
                        <div className="product-info">
                          <h5>
                            <a href="#">Brand new Nail Polish</a>
                          </h5>
                          {/* <div className="product-total">
                            <QuantityCounter />
                            <strong>
                              {" "}
                              <i className="bi bi-x-lg px-2" />
                              <span className="product-price">$39.00</span>
                            </strong>
                          </div> */}
                        </div>
                      </div>
                      <div className="">
                        <span className="product-price">$39.00</span>
                      </div>
                    </li>
                    <li className="single-product">
                      <div className="product-area">
                        <div className="product-img">
                          <img
                            src="/assets/img/inner-page/checkout-product-img1.png"
                            alt=""
                          />
                        </div>
                        <div className="product-info">
                          <h5>
                            <a href="#">Brand new Nail Polish</a>
                          </h5>
                          {/* <div className="product-total">
                            <QuantityCounter />
                            <strong>
                              {" "}
                              <i className="bi bi-x-lg px-2" />
                              <span className="product-price">$39.00</span>
                            </strong>
                          </div> */}
                        </div>
                      </div>
                      <div className="">
                        <span className="product-price">$39.00</span>
                      </div>
                    </li>
                  </ul>
                </div>
                <div
                  style={{ maxWidth: "600px" }}
                  className="coupon whistlist-section"
                >
                  {" "}
                  <div className="container">
                    <div className="row g-4">
                      <div className="col-lg-12">
                        <table className="cart-table">
                          <thead>
                            <tr>
                              <th>Cart Totals</th>
                              <th />
                              <th>$128.70</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td>Shipping</td>
                              <td>
                                <ul className="cost-list text-start">
                                  <li>Shipping Fee</li>
                                  <li>Total ( tax excl.)</li>
                                  <li>Total ( tax incl.)</li>
                                  <li>Taxes</li>
                                  <li>
                                    Shipping Enter your address to view shipping
                                    options. <br />{" "}
                                    <a href="#">Calculate shipping</a>
                                  </li>
                                </ul>
                              </td>
                              <td>
                                <ul className="single-cost text-center">
                                  <li>Fee</li>
                                  <li>$15</li>
                                  <li />
                                  <li>$15</li>
                                  <li>$15</li>
                                  <li>$5</li>
                                </ul>
                              </td>
                            </tr>
                            <tr>
                              <td>Subtotal</td>
                              <td />
                              <td>$162.70</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ProductViewModal />
      <GiftSection />
    </>
  );
};

export default Checkout;
