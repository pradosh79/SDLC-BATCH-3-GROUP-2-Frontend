import { useGlobeQuery } from "../../customHooks/queries/globe.query";

const Globe = () => {
  const { data, isPending, isError, error } = useGlobeQuery();

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>Error: {error?.message || "Failed to load section"}</p>;
  if (!data) return <p>No data from API</p>;

  return (
    <section className="globe section-padding">
      <div className="container2">
        <div className="globe_content">
          <div className="globe_text">
            <h4>{data.sectionTitle}</h4>
          </div>

          <div className="row">
            <div className="col col-50">
              <div className="globe_left">
                {[...(data.steps || [])]
                  .sort((a, b) => a.order - b.order)
                  .map((step, index) => (
                    <div key={step._id || index}>
                      <h5>{step.title}</h5>
                      <p className="post">{step.description}</p>
                    </div>
                  ))}
              </div>
            </div>

            <div className="col col-50">
              <div className="globe_right">
                <figure>
                  <img src={data.rightImage || ""} alt="img" />
                </figure>

                <div className="skilled">
                  <h6>{data.boxTitle}</h6>
                  <a href={data.buttonLink || "#!"}>
                    {data.buttonText || "Get Started Now"}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Globe;
