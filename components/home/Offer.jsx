import { Link } from "react-router-dom";
import { useCategoryListQuery } from "../../customHooks/queries/category.query";

const formatTitle = (slug) => {
  return slug
    .replace(/--/g, " ")
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
};

const Offer = () => {
  const { data, isPending, isError } = useCategoryListQuery();

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>Failed to load categories</p>;

  return (
    <section className="offer section-padding">
     <div className="get">
                <h2>Get ₹500 in credit when you spend ₹3,000 as a new Business Plus member.</h2>
                <a href="#" className="get_offer"> Get Offer</a>
      </div>
      <div className="container2">
        <div className="projects">
          <div className="project_content">
            <h3>
              Power your project with top-tier <span className="highlight">talent</span>
            </h3>
          </div>

          {Array.isArray(data) && data.length > 0 ? (
            <div className="row">
              {data.map((item) => (
                <div
                  className="col-20 col-lg-25 col-md-33 col-sm-50e
"
                  key={item._id}
                >
                  <div className="card">
                    <figure className="icon_img">
                      <img src={item.icon} alt={item.slug} />
                    </figure>

                    <div>
                      <Link to={`/category/${item.slug}`} className="card_text">
                        {formatTitle(item.slug)}
                      </Link>
                    </div>
                  </div>
                </div>
              ))}

            </div>
          ) : (
            <p>No categories available</p>
          )}
        </div>            
      </div>
    </section>
  );
};

export default Offer;
