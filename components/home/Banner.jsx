import { useState } from "react";
import { useBannerQuery } from "../../customHooks/queries/banner.query";

const Banner = () => {
   
  const [activeTab, setActiveTab] = useState("expert");
  const { data, isPending, isError } = useBannerQuery();

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>Failed to load banner</p>;
  if (!data) return <p>No banner data from API</p>;

 return (
    <>
    <section className="banner">
      <div className="container">
        <div className="hero-wrapper">
          <div className="banner-content">
            <h1>{data.heading}</h1>
          </div>

          <div className="hero-search">
            <div className="search-tabs">
            {/* <pre>{JSON.stringify(data, null, 2)}</pre> */}
              <button
                className={`tab-btn ${activeTab === "expert" ? "active" : ""}`}
                onClick={() => setActiveTab("expert")}>
                {data.tabExpertLabel}
              </button>

              <button
                className={`tab-btn ${activeTab === "job" ? "active" : ""}`}
                onClick={() => setActiveTab("job")}
              >
                {data.tabJobLabel}
              </button>
            </div>

            <p className="search-subtitle">
              {activeTab === "expert" ? data.expertSubtitle : data.jobSubtitle}
            </p>

            <div className="search-bar">
              <input
                type="text"
                placeholder={
                  activeTab === "expert"
                    ? data.expertPlaceholder
                    : data.jobPlaceholder
                }
              />
              <button className="search-btn" type="button"><i className="fa-solid fa-magnifying-glass"></i></button>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
};

export default Banner;
