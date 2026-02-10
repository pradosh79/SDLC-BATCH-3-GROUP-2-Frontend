import { useState } from "react";
import { useAdvantageQuery } from "../../customHooks/queries/advantage.query";

const Advantage = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAdvantage = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const { data, isPending, isError } = useAdvantageQuery();

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>Failed to load section</p>;
  if (!data) return null;

  // ⚠️ copy before sort to avoid mutating React Query cache
  const sortedItems = [...(data.items || [])].sort((a, b) => a.order - b.order);

  return (
    <>
      <section className="advantage-section">
        <div className="container2 advantage">
          <div className="row">
            <div className="col col-50">
              <div className="left">
                <h2>{data.sectionTitle}</h2>
                <figure>
                  <img src={data.leftImage} alt="idea" loading="lazy" />
                </figure>
              </div>
            </div>

            <div className="col col-50">
              <div className="right">
                {sortedItems.map((item, index) => (
                  <div
                    className="accordion-item"
                    key={item._id || index}
                    style={{ borderBottom: "1px solid #ccc", padding: "16px 0" }}
                  >
                    {/* HEADER */}
                    <div
                      className="accordion-header"
                      onClick={() => toggleAdvantage(index)}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "14px",
                        cursor: "pointer",
                      }}
                    >
                      <div
                        style={{
                          width: "28px",
                          height: "28px",
                          border: "1px solid #000",
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "18px",
                          fontWeight: "bold",
                        }}
                      >
                        {openIndex === index ? "−" : "+"}
                      </div>

                      <p style={{ margin: 0 }}>{item.title}</p>
                    </div>

                    {/* BODY */}
                    <div
                      style={{
                        display: openIndex === index ? "block" : "none",
                        marginTop: "12px",
                        paddingLeft: "42px",
                      }}
                    >
                      <p>{item.description}</p>
                    </div>
                  </div>
                ))}

                <div className="btn-wrap">
                  <a href={data.buttonLink || "#"} className="start-btn">
                    {data.buttonText || "Start Now For Free"}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Advantage;
