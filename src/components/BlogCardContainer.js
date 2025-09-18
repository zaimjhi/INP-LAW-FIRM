import "./BlogCardContainer.css";

const BlogCardContainer = () => {
  return (
    <section className="blog-card-container">
      <h1 className="our-lawyers-think">
        {" "}
        Our lawyers think positively, constructively and adaptively
      </h1>
      <div className="frame-image-blog">
        <div className="advocate-card8">
          <div className="image-70-parent">
            <img
              className="image-70-icon1"
              loading="eager"
              alt=""
              src="/image-70@2x.png"
            />
            <h2 className="imran-nating-sh">Imran Nating, S.H., M.H.</h2>
          </div>
          <div className="image-71" />
        </div>
        <div className="advocate-card9">
          <div className="image-70-group">
            <img
              className="image-70-icon2"
              loading="eager"
              alt=""
              src="/image-70-1@2x.png"
            />
            <h2 className="imran-nating-sh1">
              M. Yusuf Syamsuddin, S.H., M.H.
            </h2>
          </div>
          <div className="image-711" />
        </div>
      </div>
      <div className="body-btn-blog">
        <div className="body-btn23">
          <b className="body-btn24">View More</b>
        </div>
      </div>
    </section>
  );
};

export default BlogCardContainer;
