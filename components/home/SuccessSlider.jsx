//import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import briefcaseImg from "/src/assets/HOME_PAGE/slider/briefcase-01.svg";
import ClientImg from "/src/assets/HOME_PAGE/slider/Client - Anita R..png";
import paintboardImg from "/src/assets/HOME_PAGE/slider/paint-board.svg";
import shivaImg from "/src/assets/HOME_PAGE/slider/shiva.png";
import bitcoinImg from "/src/assets/HOME_PAGE/slider/bitcoin-cpu.svg";
import mitulImg from "/src/assets/HOME_PAGE/slider/mitul.png";
import { useRef } from "react";



const SuccessSlider = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section className="success-sec section-padding">
      <div className="container2">
        <div className="head-start">
          <h2 className="title-head">
            Success Stories <span className="highlight">from Our Community</span>
          </h2>
        </div>

        <Swiper
          modules={[Navigation]}
          navigation={true} 
          spaceBetween={30}
          slidesPerView={3}
          breakpoints={{
            320: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          onInit={(swiper) => {
           
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;

            swiper.navigation.init();
            swiper.navigation.update();
          }}
          className="successSwiper"
        >
          {/* SLIDE 1 */}
          <SwiperSlide>
            <div className="success-card">
              <div className="success-title">
                <div className="business-icon">
                  <img src={briefcaseImg} alt="briefcase" />
                </div>
                <h3 className="headline">BUSINESS ASSISTANCE</h3>
              </div>
              <p>Posting jobs and finding the right freelancer has never been easier.</p>

              <div className="client-part">
                <div className="client-name">
                  <h4 className="clint-profile">Client - Anita R.</h4>
                  <h4 className="clint-profile">Startup Founder</h4>
                  <h4 className="clint-profile">Dec 5, 2025</h4>
                </div>
                <div className="client-image">
                  <img src={ClientImg} alt="client" />
                </div>
              </div>
            </div>
          </SwiperSlide>

          {/* SLIDE 2 */}
          <SwiperSlide>
            <div className="success-card">
              <div className="success-title">
                <div className="business-icon">
                  <img src={paintboardImg} alt="paintboard" />
                </div>
                <h3 className="headline">CREATIVE & CONTENT</h3>
              </div>

              <p>Clear job descriptions, easy communication, and smooth workflow.</p>

              <div className="client-part">
                <div className="client-name">
                  <h4 className="clint-profile">Freelancer - Shiva G.</h4>
                  <h4 className="clint-profile">Graphic Designer</h4>
                  <h4 className="clint-profile">June 20, 2025</h4>
                </div>
                <div className="client-image">
                  <img src={shivaImg} alt="client" />
                </div>
              </div>
            </div>
          </SwiperSlide>

          

          {/* SLIDE 3 */}
          <SwiperSlide>
            <div className="success-card">
              <div className="success-title">
                <div className="business-icon">
                  <img src={bitcoinImg} alt="bitcoin" />
                </div>
                <h3 className="headline">DEV & IT</h3>
              </div>

              <p>Secure payments and smooth bidding helped grow my freelance career.</p>

              <div className="client-part">
                <div className="client-name">
                  <h4 className="clint-profile">Freelancer - Mitul Sen</h4>
                  <h4 className="clint-profile">Web Developer</h4>
                  <h4 className="clint-profile">Sep 15, 2025</h4>
                </div>
                <div className="client-image">
                  <img src={mitulImg} alt="client" />
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="success-card">
              <div className="success-title">
                <div className="business-icon">
                  <img src={briefcaseImg} alt="briefcase" />
                </div>
                <h3 className="headline">BUSINESS ASSISTANCE</h3>
              </div>
              <p>Posting jobs and finding the right freelancer has never been easier.</p>

              <div className="client-part">
                <div className="client-name">
                  <h4 className="clint-profile">Client - Anita R.</h4>
                  <h4>Startup Founder</h4>
                  <h4>Dec 5, 2025</h4>
                </div>
                <div className="client-image">
                  <img src={ClientImg} alt="client" />
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="success-card">
              <div className="success-title">
                <div className="business-icon">
                  <img src={briefcaseImg} alt="briefcase" />
                </div>
                <h3 className="headline">BUSINESS ASSISTANCE</h3>
              </div>
              <p>Posting jobs and finding the right freelancer has never been easier.</p>

              <div className="client-part">
                <div className="client-name">
                  <h4 className="clint-profile">Client - Anita R.</h4>
                  <h4>Startup Founder</h4>
                  <h4>Dec 5, 2025</h4>
                </div>
                <div className="client-image">
                  <img src={ClientImg} alt="client" />
                </div>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>

      {/* CUSTOM NAVIGATION */}
      <div className="success-nav">
        <button ref={prevRef} className="swiper-button-prev-custom">
          ◀
        </button>
        <button ref={nextRef} className="swiper-button-next-custom">
          ▶
        </button>
      </div>
    </section>
  );
};

export default SuccessSlider;


