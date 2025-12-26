import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import ProductViewModal from "@/src/components/common/ProductViewModal";
import SelectComponent from "@/src/components/common/SelectComponent";
import { useCountdownTimer } from "@/src/hooks/useCountdownTimer";
import Box from "@mui/material/Box";
import Slider from "@mui/material/Slider";
import { products } from "@/src/data/products";
import ProductCard from "@/src/components/product/ProductCard/ProductCard";
import GridView from "@/src/components/GridView/GridView";

function valuetext(value) {
  return `${value}°C`;
}
const ShopPage = () => {
  const [isOpenSiebar, setIsOpenSidebar] = useState(false);
  const sidebarRef = useRef(null);
  const endTime = "2023-10-23";
  const { days, hours, minutes, seconds } = useCountdownTimer(endTime);
  const sidebarBtnRef = useRef(null);
  const [activeColumn, setActiveColumn] = useState("column-4"); // Initialize activeColumn to 'column-1'
  const handleColumnClick = (column) => {
    setActiveColumn(column);
  };

  const [value, setValue] = useState([20, 37]);
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (
        isOpenSiebar &&
        sidebarRef.current &&
        !sidebarRef.current.contains(e.target)
      ) {
        setIsOpenSidebar(false);
      }
      if (
        isOpenSiebar &&
        sidebarBtnRef.current &&
        !sidebarBtnRef.current.contains(e.target)
      ) {
        setIsOpenSidebar(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [isOpenSiebar]);

  const toggleSidebar = () => {
    setIsOpenSidebar(!isOpenSiebar);
  };

  const handleFilterClick = (e) => {
    e.stopPropagation();
    toggleSidebar();
  };

  return (
    <>
      <div
        className={`filter-sidebar ${isOpenSiebar ? "slide" : ""}`}
        ref={sidebarRef}
      >
        <div className="sidebar-area">
          <div className="shop-widget mb-30">
            <h5 className="shop-widget-title">Price Filter</h5>
            <Box
              sx={{ xs: "100%", sm: "50%", md: "33.33%", lg: "25%", xl: "20%" }}
            >
              <Slider
                getAriaLabel={() => "Temperature range"}
                value={value}
                sx={{
                  color: "#222222", // Change the color here
                }}
                onChange={handleChange}
                valueLabelDisplay="auto"
                getAriaValueText={valuetext}
              />
              <div className="range-wrap">
                <div className="slider-labels">
                  <div className="caption">
                    <span id="slider-range-value1">${value[0]}</span>
                  </div>
                  <a href="#">Apply</a>
                  <div className="caption">
                    <span id="slider-range-value2">${value[1]}</span>
                  </div>
                </div>
              </div>
            </Box>
          </div>
          <div className="shop-widget mb-30">
            <div className="check-box-item">
              <h5 className="shop-widget-title">Categories</h5>
              <ul className="shop-item">
                <li>
                  <Link legacyBehavior href="/shop">
                    <a>All Product</a>
                  </Link>
                </li>
                <li>
                  <Link legacyBehavior href="/shop">
                    <a>Healthy &amp; Natural</a>
                  </Link>
                </li>
                <li>
                  <Link legacyBehavior href="/shop">
                    <a>Beauty &amp; Cosmetics</a>
                  </Link>
                </li>
                <li>
                  <Link legacyBehavior href="/shop">
                    <a>Selfcare Veggies</a>
                  </Link>
                </li>
                <li>
                  <Link legacyBehavior href="/shop">
                    <a>Personal Care</a>
                  </Link>
                </li>
                <li>
                  <Link legacyBehavior href="/shop">
                    <a>Men’s Collections</a>
                  </Link>
                </li>
                <li>
                  <Link legacyBehavior href="/shop">
                    <a>kids &amp; Baby Set</a>
                  </Link>
                </li>
                <li>
                  <Link legacyBehavior href="/shop">
                    <a>Summer product</a>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="shop-widget mb-30">
            <div className="check-box-item">
              <h5 className="shop-widget-title">Our Brand </h5>
              <ul className="shop-item">
                <li className="brand-list">
                  <Link legacyBehavior href="/shop">
                    <a>
                      Nivea
                      <span>50</span>
                    </a>
                  </Link>
                </li>
                <li className="brand-list">
                  <Link legacyBehavior href="/shop">
                    <a>
                      Loreal
                      <span>35</span>
                    </a>
                  </Link>
                </li>
                <li className="brand-list">
                  <Link legacyBehavior href="/shop">
                    <a>
                      Gillette
                      <span>20</span>
                    </a>
                  </Link>
                </li>
                <li className="brand-list">
                  <Link legacyBehavior href="/shop">
                    <a>
                      Garnier
                      <span>18</span>
                    </a>
                  </Link>
                </li>
                <li className="brand-list">
                  <Link legacyBehavior href="/shop">
                    <a>
                      Cetaphil
                      <span>06</span>
                    </a>
                  </Link>
                </li>
                <li className="brand-list">
                  <Link legacyBehavior href="/shop">
                    <a>
                      Aveeno
                      <span>08</span>
                    </a>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="shop-widget">
            <h5 className="shop-widget-title">Top Rated Product</h5>
            <div className="top-product-widget mb-20">
              <div className="top-product-img">
                <Link legacyBehavior href="/product-default">
                  <a>
                    <img src="/assets/img/inner-page/top-product1.png" alt="" />
                  </a>
                </Link>
              </div>
              <div className="top-product-content">
                <h6>
                  <Link legacyBehavior href="/product-default">
                    <a>Estee Lauder new Body Lotion</a>
                  </Link>
                </h6>
                <span>
                  $150.00 <del>$200.00</del>
                </span>
              </div>
            </div>
            <div className="top-product-widget mb-20">
              <div className="top-product-img">
                <Link legacyBehavior href="/product-default">
                  <a>
                    <img src="/assets/img/inner-page/top-product2.png" alt="" />
                  </a>
                </Link>
              </div>
              <div className="top-product-content">
                <h6>
                  <Link legacyBehavior href="/product-default">
                    <a>Argan &amp; Olive Nature organ Oil</a>
                  </Link>
                </h6>
                <span>
                  $130.00 <del>$200.00</del>
                </span>
              </div>
            </div>
            <div className="top-product-widget">
              <div className="top-product-img">
                <Link legacyBehavior href="/product-default">
                  <a>
                    <img src="/assets/img/inner-page/top-product3.png" alt="" />
                  </a>
                </Link>
              </div>
              <div className="top-product-content">
                <h6>
                  <Link legacyBehavior href="/product-default">
                    <a>Char Pull black &amp; gray Face Mask</a>
                  </Link>
                </h6>
                <span>
                  $110.00 <del>$200.00</del>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="shop-list-section mt-110 mb-110">
        <div className="container-lg container-fluid">
          <div className="shop-columns-title-section mb-40">
            <p>Showing 1–12 of 101 results</p>
            <div className="filter-selector">
              <div className="filter" onClick={handleFilterClick}>
                <div className="filter-icon">
                  <svg
                    width={18}
                    height={18}
                    viewBox="0 0 18 18"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g clipPath="url(#clip0_456_25)">
                      <path d="M0.5625 3.17317H9.12674C9.38486 4.34806 10.4341 5.2301 11.6853 5.2301C12.9366 5.2301 13.9858 4.3481 14.2439 3.17317H17.4375C17.7481 3.17317 18 2.92131 18 2.61067C18 2.30003 17.7481 2.04817 17.4375 2.04817H14.2437C13.9851 0.873885 12.9344 -0.00871277 11.6853 -0.00871277C10.4356 -0.00871277 9.38545 0.873744 9.12695 2.04817H0.5625C0.251859 2.04817 0 2.30003 0 2.61067C0 2.92131 0.251859 3.17317 0.5625 3.17317ZM10.191 2.61215L10.191 2.6061C10.1935 1.78461 10.8638 1.11632 11.6853 1.11632C12.5057 1.11632 13.1761 1.78369 13.1796 2.6048L13.1797 2.61306C13.1784 3.43597 12.5086 4.10513 11.6853 4.10513C10.8625 4.10513 10.1928 3.43663 10.191 2.61422L10.191 2.61215ZM17.4375 14.8268H14.2437C13.985 13.6525 12.9344 12.7699 11.6853 12.7699C10.4356 12.7699 9.38545 13.6524 9.12695 14.8268H0.5625C0.251859 14.8268 0 15.0786 0 15.3893C0 15.7 0.251859 15.9518 0.5625 15.9518H9.12674C9.38486 17.1267 10.4341 18.0087 11.6853 18.0087C12.9366 18.0087 13.9858 17.1267 14.2439 15.9518H17.4375C17.7481 15.9518 18 15.7 18 15.3893C18 15.0786 17.7481 14.8268 17.4375 14.8268ZM11.6853 16.8837C10.8625 16.8837 10.1928 16.2152 10.191 15.3928L10.191 15.3908L10.191 15.3847C10.1935 14.5632 10.8638 13.8949 11.6853 13.8949C12.5057 13.8949 13.1761 14.5623 13.1796 15.3834L13.1797 15.3916C13.1785 16.2146 12.5086 16.8837 11.6853 16.8837ZM17.4375 8.43751H8.87326C8.61514 7.26262 7.56594 6.38062 6.31466 6.38062C5.06338 6.38062 4.01418 7.26262 3.75606 8.43751H0.5625C0.251859 8.43751 0 8.68936 0 9.00001C0 9.31068 0.251859 9.56251 0.5625 9.56251H3.75634C4.01498 10.7368 5.06559 11.6194 6.31466 11.6194C7.56439 11.6194 8.61455 10.7369 8.87305 9.56251H17.4375C17.7481 9.56251 18 9.31068 18 9.00001C18 8.68936 17.7481 8.43751 17.4375 8.43751ZM7.80901 8.99853L7.80898 9.00458C7.80652 9.82607 7.13619 10.4944 6.31466 10.4944C5.49429 10.4944 4.82393 9.82699 4.82038 9.00591L4.82027 8.99769C4.8215 8.17468 5.49141 7.50562 6.31466 7.50562C7.13753 7.50562 7.80718 8.17408 7.80905 8.99653L7.80901 8.99853Z" />
                    </g>
                  </svg>
                </div>
                <span>Filters</span>
              </div>
              <div className="selector">
                <SelectComponent
                  options={["Price Low to High", "Price High to Low"]}
                  placeholder="Default Sorting"
                />
              </div>
              <GridView
                activeColumn={activeColumn}
                handleColumnClick={handleColumnClick}
              />
            </div>
          </div>
          <div className="all-products list-grid-product-wrap ">
            <div className="row gy-4 mb-80 ">
              {products.map((p) => (
                <ProductCard
                  href={`/shop/product/${p.id}`}
                  key={p.id}
                  {...p}
                  colClass={`col${
                    activeColumn === "column-4"
                      ? "-lg-3"
                      : activeColumn === "column-3"
                      ? "-md-4"
                      : activeColumn === "column-2"
                      ? "-sm-6"
                      : "nop"
                  }`}
                />
              ))}
            </div>
          </div>
          <nav className="shop-pagination">
            <ul className="pagination-list">
              <li>
                <a href="#" className="shop-pagi-btn">
                  <i className="bi bi-chevron-left" />
                </a>
              </li>
              <li>
                <a href="#">1</a>
              </li>
              <li>
                <a href="#" className="active">
                  2
                </a>
              </li>
              <li>
                <a href="#">3</a>
              </li>
              <li>
                <a href="#">
                  <i className="bi bi-three-dots" />
                </a>
              </li>
              <li>
                <a href="#">6</a>
              </li>
              <li>
                <a href="#" className="shop-pagi-btn">
                  <i className="bi bi-chevron-right" />
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
      <ProductViewModal />
    </>
  );
};

export default ShopPage;
