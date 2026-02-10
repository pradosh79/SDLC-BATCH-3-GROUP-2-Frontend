import delay_picturesImg from "/src/assets/HOME_PAGE/ComparePricing/delay_pictures.png";

const Compare = () => {
  return (
    <>
        <section className="compare section-padding">
            <div className="container2">
                <div className="row compare-both">
                    <div className="col col-50">
                        <div className="compare-content">
                            <h4> <span className="highlight"> Compare Pricing </span> Before You Hire </h4>
                            <p>We’ll calculate the average cost for freelancers with the skills you need.</p>
                            <div className="input-container ">
                                <input type="text" className="input-field"
                                    placeholder="Start your project with a brief description"/>
                                <a href="#!" className="next-btn">Next</a>
                            </div>
                        </div>
                    </div>

                    <div className="col col-50">
                        <div className="compare-content">

                            
                            <div className="swiper priceSwiper">
                                <div className="swiper-wrapper">

                                    <div className="swiper-slide">
                                        <figure>
                                            <img src={delay_picturesImg}
                                                alt="pricing 1"/>
                                        </figure>
                                    </div>

                                    <div className="swiper-slide">
                                        <figure>
                                            <img src="./asset/HOME_PAGE/Compare Pricing/pricing-img2.png"
                                                alt="pricing 2"/>
                                        </figure>
                                    </div>

                                    <div className="swiper-slide">
                                        <figure>
                                            <img src="./asset/HOME_PAGE/Compare Pricing/pricing-img3.png"
                                                alt="pricing 3"/>
                                        </figure>
                                    </div>
                                    <div className="swiper-slide">
                                        <figure>
                                            <img src="./asset/HOME_PAGE/Compare Pricing/pricing-img4.png"
                                                alt="pricing 3"/>
                                        </figure>
                                    </div>

                                    <div className="swiper-slide">
                                        <figure>
                                            <img src="./asset/HOME_PAGE/Compare Pricing/pricing-img5.png"
                                                alt="pricing 3"/>
                                        </figure>
                                    </div>


                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </section>



    </>
  );
};

export default Compare;
