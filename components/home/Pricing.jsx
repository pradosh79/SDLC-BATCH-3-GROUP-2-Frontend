const Pricing = () => {
  return (
      <>
        <section className="paying-sec section-padding">
            <div className="container2">
                <div className="paying-content">
                    <h4> <span className="highlight">No upfront charges</span> — Pay after hiring the Talent</h4>
                </div>
                <div className="row ">
                    <div className="col col-50 col-md-100">

                        <div className="card basic">
                            <h3 className="plan-title">Basic</h3>
                            <p className="plan-subtitle">For starting out</p>
                            <p className="fee">5% Service fee after hiring</p>
                            <p className="feature-heading">Basic Plan includes:</p>
                            <ul className="features">
                                <li>Post and manage up to 5 jobs per month</li>
                                <li>Access to a limited pool of freelancers</li>
                                <li>Secure payment processing through the platform</li>
                            </ul>

                            <a href="#!" className="btn basic">Start Now for Free</a>
                        </div>
                    </div>
                    <div className="col col-50 col-md-100">

                        <div className="card business ">
                            <div className="badge">POPULAR</div>
                            <h3 className="plan-title">Business Prime</h3>
                            <p className="plan-subtitle">For growing</p>
                            <p className="fee">10% Service fee after hiring</p>
                            <p className="feature-heading">Everything in Basic, plus :</p>

                            <ul className="features">
                                <li>Post and manage unlimited jobs</li>
                                <li>Access to top-tier freelancers</li>
                                <li>Advanced project management tools and analytics</li>
                                <li>Priority support</li>
                            </ul>

                            <a href="#!" className="btn business">Start Now for Free</a>
                        </div>

                    </div>
                </div>
            </div>
        </section>


      </>
  );
};

export default Pricing;
