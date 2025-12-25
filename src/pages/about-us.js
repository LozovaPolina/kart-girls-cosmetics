import React, { useState } from "react";
import BestBrand from "../components/Home/BestBrand";
import BeautyArticle from "../components/Home/BeautyArticle";
import MakeupSection from "../components/Home/MakeupSection";
import Testimonial from "../components/Home/Testimonial";
import Newsletter from "../components/Home/Newsletter";
import InstagramSection from "../components/Home/InstagramSection";
// import 'node_modules/react-modal-video/css/modal-video.css';
import ModalVideo from "react-modal-video";

const AboutPage = () => {
  const [isOpen, setOpen] = useState(false);
  return (
    <>
      <div className="about-us-banner mt-110  mb-110">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="about-us-thumb hover-img mb-60">
                <img
                  src="/assets/img/inner-page/about-us-banner-img.png"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
        {/* Start About Us Content Section section */}
        <div className="about-us-content">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-8">
                <div className="about-us-wrapper">
                  <h1>
                    Kart — <span className="color-green">Professional</span>{" "}
                    Beauty Care Created in the Salon
                  </h1>
                  <p>
                    Kart is a beauty salon where every detail is focused on
                    results. We create and use professional beauty products for
                    skin, nail, and body care, combining salon-level performance
                    with everyday comfort. Our approach is built on hands-on
                    experience, proven formulas, and visible effectiveness. We
                    carefully select products for manicure, pedicure, and
                    complete skincare routines. Every formula is tested in real
                    salon conditions to ensure safety, consistency, and
                    long-lasting results. We don’t follow trends blindly — we
                    choose what truly works and delivers noticeable
                    improvements.
                  </p>
                  <p>
                    Kart stands for quality you can trust, clean formulations,
                    and attention to every client. Our products are designed to
                    support professional treatments and maintain results at
                    home.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="about-us-video ">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="about-video-thumb">
                <img src="/assets/img/inner-page/about-video-bg.png" alt="" />
                <a data-fancybox="popup-video" onClick={() => setOpen(true)}>
                  <i className="bi bi-play-fill" />
                </a>
              </div>
            </div>
          </div>
        </div>
        <React.Fragment>
          <ModalVideo
            allowFullScreen={true}
            channel="youtube"
            youtube={{ mute: 0, autoplay: 0 }}
            isOpen={isOpen}
            videoId="lnTWVAyMHg0"
            onClose={() => setOpen(false)}
          />
        </React.Fragment>
      </div>
      <div className="mt-70">
        <BestBrand />
      </div>
      <MakeupSection />
      <Testimonial />
      <BeautyArticle />
      <Newsletter />
      <InstagramSection />
    </>
  );
};

export default AboutPage;
