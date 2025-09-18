import BlogCard2 from "./BlogCard2";
import "./FrameComponent11.css";

const FrameComponent11 = () => {
  return (
    <section className="blogcardscontainer-wrapper">
      <div className="blogcardscontainer">
        <div className="blogcardscontainer-child" />
        <BlogCard2
          image25="/image-25-71@2x.png"
          propFlex="unset"
          propAlignSelf="stretch"
        />
        <div className="blog-card-wrapper3">
          <div className="blog-card7">
            <img
              className="image-25-icon10"
              loading="eager"
              alt=""
              src="/image-253@2x.png"
            />
            <div className="blog-title-frame1">
              <div className="icon-frame1">
                <b className="blog-title-goes9">Blog Title Goes Here</b>
                <div className="lorem-text1">
                  <div className="text-button-instance2">
                    <img className="icon58" alt="" src="/icon-2.svg" />
                    <div className="february-20248">12 February 2024</div>
                  </div>
                </div>
              </div>
              <div className="lorem-ipsum-dolor15">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
                aliquet, leo sit amet lacinia egestas, ex magna ...
              </div>
              <div className="text-button18">
                <div className="tiny-btn14">Read More</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FrameComponent11;
