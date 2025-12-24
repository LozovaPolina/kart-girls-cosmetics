import { useCountdownTimer } from "@/src/hooks/useCountdownTimer";
import Button from "@/src/shared/Button";
import Link from "next/link";

export default function ProductCard({
  href,
  title,
  brand,
  price,
  oldPrice,
  images = [],
  discount,
  isNew,
  outOfStock,
  sizes,
  rating = 5,
  reviews = 0,
  countdownEnd,
  colClass = "col-lg-4 col-md-6",
  cardStyle = "",
}) {
  const countdown = countdownEnd ? useCountdownTimer(countdownEnd) : null;

  return (
    <div className={colClass}>
      <div className={`product-card ${cardStyle}  hover-btn `}>
        <div className={`product-card-img ${images[1] ? "double-img" : ""}`}>
          <Link legacyBehavior href={href}>
            <a>
              <img src={images[0]} alt={title} className="img1" />
              {images[1] && (
                <img src={images[1]} alt={title} className="img2" />
              )}

              {countdown && (
                <div className="countdown-timer">
                  <ul>
                    <li className="times">{countdown.days}</li>:
                    <li className="times">{countdown.hours}</li>:
                    <li className="times">{countdown.minutes}</li>:
                    <li className="times">{countdown.seconds}</li>
                  </ul>
                </div>
              )}

              {(isNew || discount) && (
                <div className="batch">
                  {isNew && <span className="new">New</span>}
                  {discount && <span>-{discount}%</span>}
                </div>
              )}
            </a>
          </Link>

          {outOfStock && (
            <div className="out-of-stock">
              <span>Out Of Stock</span>
            </div>
          )}

          <div className="overlay">
            <div className="cart-area">
              <Button
                rounded={false}
                style="add-cart-btn"
                href={outOfStock ? "/shop/out-of-stock" : "/shop/cart"}
              >
                {outOfStock
                  ? "Request Stock"
                  : sizes
                  ? "Select options"
                  : "Add To Cart"}
              </Button>
            </div>
          </div>
        </div>

        <div className="product-card-content">
          <h6>
            <Link legacyBehavior href={href}>
              <a className="hover-underline">{title}</a>
            </Link>
          </h6>

          <p>
            <Link legacyBehavior href="/shop">
              <a>{brand}</a>
            </Link>
          </p>

          <p className="price">
            {oldPrice ? (
              <>
                ${price} <del>${oldPrice}</del>
              </>
            ) : (
              price
            )}
          </p>

          {sizes && (
            <ul className="product-size">
              {sizes.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          )}

          <div className="rating">
            <ul>
              {[...Array(rating)].map((_, i) => (
                <li key={i}>
                  <i className="bi bi-star-fill" />
                </li>
              ))}
            </ul>
            <span>({reviews})</span>
          </div>
        </div>

        <span className="for-border" />
      </div>
    </div>
  );
}
