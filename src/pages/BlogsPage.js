import ContainerFrame from "../components/ContainerFrame";
import BlogCard2 from "../components/BlogCard2";
import FrameComponent10 from "../components/FrameComponent10";
import FrameComponent9 from "../components/FrameComponent9";
import Footer1 from "../components/Footer1";
import "./BlogsPage.css";

const BlogsPage = () => {
  return (
    <div className="blogs-page">
      <ContainerFrame />
      <section className="frame-blog-card-wrapper">
        <div className="frame-blog-card">
          <BlogCard2 image25="/image-253@2x.png" />
          <FrameComponent10 image25="/image-25-12@2x.png" />
          <FrameComponent10
            image25="/image-25-22@2x.png"
            propPadding="906px 0px 0px"
          />
          <FrameComponent10
            image25="/image-25-32@2x.png"
            propPadding="1359px 0px 0px"
          />
          <FrameComponent10
            image25="/image-25-42@2x.png"
            propPadding="1812px 0px 0px"
          />
          <FrameComponent10
            image25="/image-25-51@2x.png"
            propPadding="2265px 0px 0px"
          />
          <FrameComponent10
            image25="/image-253@2x.png"
            propPadding="2718px 0px 0px"
          />
          <div className="blog-card-wrapper">
            <div className="blog-card">
              <img
                className="image-25-icon1"
                loading="eager"
                alt=""
                src="/image-25-71@2x.png"
              />
              <div className="frame-parent1">
                <div className="blog-title-goes-here-parent">
                  <b className="blog-title-goes1">Blog Title Goes Here</b>
                  <div className="frame-wrapper">
                    <div className="icon-parent">
                      <img className="icon10" alt="" src="/icon-2.svg" />
                      <div className="february-2024">12 February 2024</div>
                    </div>
                  </div>
                </div>
                <div className="lorem-ipsum-dolor">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Nullam aliquet, leo sit amet lacinia egestas, ex magna ...
                </div>
                <div className="text-button3">
                  <div className="tiny-btn1">Read More</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <FrameComponent9 />
      <Footer1 propGap="20px" propGap1="20px" />
    </div>
  );
};

export default BlogsPage;
