import BlogCard from "./BlogCard";
import "./ScrolingBlogContainer.css";

const ScrolingBlogContainer = () => {
  return (
    <section className="scroling-blog-container">
      <div className="scroling-blog-container1">
        <div className="scroling-blog-container2">
          <h1 className="explore-our-law">
            {" "}
            Explore our law firm's latest updates.
          </h1>
        </div>
        <div className="scroling-blog">
          <div className="blog-card-wrapper1">
            <div className="blog-card2">
              <BlogCard image25="/image-25-1@2x.png" />
              <BlogCard
                image25="/image-25-2@2x.png"
                propMargin="unset"
                propPadding="var(--padding-5xs) var(--padding-2xs) var(--padding-5xs) var(--padding-sm)"
              />
              <BlogCard
                image25="/image-25-3@2x.png"
                propMargin="0"
                propPadding="0px 4px 0px 8px"
              />
              <div className="blog-card3">
                <img
                  className="image-25-icon3"
                  loading="eager"
                  alt=""
                  src="/image-25-4@2x.png"
                />
                <div className="blog-card-child">
                  <div className="frame-parent4">
                    <div className="blog-title-goes-here-container">
                      <h2 className="blog-title-goes3">Blog Title Goes Here</h2>
                      <div className="frame-wrapper3">
                        <div className="icon-container">
                          <img className="icon18" alt="" src="/icon-2.svg" />
                          <div className="february-2024-wrapper">
                            <div className="february-20242">
                              12 February 2024
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="lorem-ipsum-dolor5">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Nullam aliquet, leo sit amet lacinia egestas, ex magna ...
                    </div>
                    <div className="text-button7">
                      <div className="tiny-btn4">Read More</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="body-btn-container">
        <div className="body-btn25">
          <b className="body-btn26">View More</b>
        </div>
      </div>
    </section>
  );
};

export default ScrolingBlogContainer;
