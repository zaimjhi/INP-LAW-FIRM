import Blogpageframe from "../components/Blogpageframe";
import BlogCard1 from "../components/BlogCard1";
import ContactInfoFrames from "../components/ContactInfoFrames";
import "./KBlogsPage.css";

const KBlogsPage = () => {
  return (
    <div className="k-blogs-page">
      <Blogpageframe />
      <main className="blog-title-frame">
        <section className="blog-card-frame">
          <div className="blog-slide">
            <div className="blog-text">
              <h1 className="blogs">Blogs</h1>
              <div className="blogs1">Blogs</div>
            </div>
            <h1 className="lates-update-from">
              {" "}
              Lates update from our boutique law firm
            </h1>
          </div>
        </section>
        <section className="footer">
          <div className="blog-slider">
            <img
              className="blog-slider-child"
              loading="eager"
              alt=""
              src="/rectangle-48@2x.png"
            />
            <h1 className="blog-title-goes">Blog Title Goes Here</h1>
            <div className="text-hover-container">
              <div className="text-button1">
                <b className="body-btn15">Read More</b>
              </div>
            </div>
          </div>
          <div className="blog-card-frame1">
            <BlogCard1 image25="/image-251@2x.png" />
            <BlogCard1
              image25="/image-25-11@2x.png"
              propTop="0px"
              propLeft="666.5px"
              propMargin="0 !important"
              propPosition="absolute"
              propMargin1="unset"
            />
            <BlogCard1
              image25="/image-25-21@2x.png"
              propTop="583px"
              propLeft="0.5px"
              propMargin="0 !important"
              propPosition="absolute"
              propMargin1="unset"
            />
            <BlogCard1
              image25="/image-25-31@2x.png"
              propTop="583px"
              propLeft="666.5px"
              propMargin="0 !important"
              propPosition="absolute"
              propMargin1="0"
            />
            <BlogCard1
              image25="/image-25-41@2x.png"
              propTop="1166px"
              propLeft="0.5px"
              propMargin="0 !important"
              propPosition="absolute"
              propMargin1="unset"
            />
            <BlogCard1
              image25="/image-25-5@2x.png"
              propTop="1166px"
              propLeft="666.5px"
              propMargin="0 !important"
              propPosition="absolute"
              propMargin1="unset"
            />
            <BlogCard1
              image25="/image-251@2x.png"
              propTop="1749px"
              propLeft="0.5px"
              propMargin="0 !important"
              propPosition="absolute"
              propMargin1="unset"
            />
            <BlogCard1
              image25="/image-25-7@2x.png"
              propTop="1749px"
              propLeft="666.5px"
              propMargin="0 !important"
              propPosition="absolute"
              propMargin1="unset"
            />
          </div>
        </section>
        <div className="group-icon-container">
          <div className="rectangle-parent3">
            <div className="frame-child4" />
            <img className="icon5" alt="" src="/icon-22.svg" />
          </div>
          <div className="rectangle-parent4">
            <div className="frame-child5" />
            <div className="div3">1</div>
          </div>
          <div className="rectangle-parent5">
            <div className="frame-child6" />
            <div className="div4">2</div>
          </div>
          <div className="rectangle-parent6">
            <div className="frame-child7" />
            <div className="div5">3</div>
          </div>
          <div className="rectangle-parent7">
            <div className="frame-child8" />
            <div className="div6">...</div>
          </div>
          <div className="rectangle-parent8">
            <div className="frame-child9" />
            <div className="div7">10</div>
          </div>
          <div className="rectangle-parent9">
            <div className="frame-child10" />
            <img className="icon6" alt="" src="/icon-31.svg" />
          </div>
        </div>
      </main>
      <ContactInfoFrames />
      <div className="body-button">
        <div className="body-btn16">
          <b className="body-btn17">Get in Touch</b>
        </div>
      </div>
    </div>
  );
};

export default KBlogsPage;
