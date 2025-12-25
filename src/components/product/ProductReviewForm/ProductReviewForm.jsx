import React from "react";

function ProductReviewForm(props) {
  return (
    <div className="comment-section style-3">
      <div className="comment-title">
        <h3>Write Your Review</h3>
      </div>
      <p>Your email adress will be save &amp; secure, Also not published.</p>
      <form className="contact-form">
        <div className="row">
          <div className="col-lg-12 mb-20">
            <div className="form-inner2 mb-10">
              <div className="review-rate-area">
                <p>Your Rating:</p>
                <div className="rate">
                  <input type="radio" id="star5" name="rate" defaultValue={5} />
                  <label htmlFor="star5" title="text">
                    5 stars
                  </label>
                  <input type="radio" id="star4" name="rate" defaultValue={4} />
                  <label htmlFor="star4" title="text">
                    4 stars
                  </label>
                  <input type="radio" id="star3" name="rate" defaultValue={3} />
                  <label htmlFor="star3" title="text">
                    3 stars
                  </label>
                  <input type="radio" id="star2" name="rate" defaultValue={2} />
                  <label htmlFor="star2" title="text">
                    2 stars
                  </label>
                  <input type="radio" id="star1" name="rate" defaultValue={1} />
                  <label htmlFor="star1" title="text">
                    1 star
                  </label>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-12">
            <div className="form-inner mb-20">
              <textarea
                rows={5}
                placeholder="Your Reviews *"
                defaultValue={""}
              />
            </div>
          </div>
          <div className="col-md-12">
            <div className="form-inner mb-20">
              <input type="text" placeholder="Enter Your Name" />
            </div>
          </div>
          <div className="col-md-12">
            <div className="form-inner mb-20">
              <input type="email" placeholder="Enter your email" required />
            </div>
          </div>
          <div className="col-md-12 pt-30">
            <button type="submit" className="primary-btn1 hover-btn3">
              Submit
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default ProductReviewForm;
