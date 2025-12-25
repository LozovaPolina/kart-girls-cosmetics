import React from "react";

function ProductComment(props) {
  return (
    <li>
      <div className="author-img">
        <img src="/assets/img/inner-page/comment-author1.png " alt="" />
      </div>
      <div className="comment-content">
        <div className="author-post style-2">
          <div className="author-info">
            <h5>
              Polard Girdet, <span> 02 June,2023</span>
            </h5>
          </div>
          <ul className="rating">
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
        </div>
        <p>
          Odio tellus, dignissim fermentumara purus nec, consequat dapibus
          metus.Vivamusut urna world classo mauris, faucibus at egestas quis,
          fermentum egetonav neque. Duisonajt pharetra lectus nec risusonota and
          we are always support our customer support available.
        </p>
      </div>
    </li>
  );
}

export default ProductComment;
