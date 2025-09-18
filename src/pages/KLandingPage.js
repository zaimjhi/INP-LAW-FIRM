import FrameImage from "../components/FrameImage";
import BlogTitleGoesHere from "../components/BlogTitleGoesHere";
import Pexelsorashimazaki from "../components/Pexelsorashimazaki";
import BlogCardContainer from "../components/BlogCardContainer";
import ScrolingBlogContainer from "../components/ScrolingBlogContainer";
import Notapplicablenonewnameforempty from "../components/Notapplicablenonewnameforempty";
import Footer from "../components/Footer";
import "./KLandingPage.css";

const KLandingPage = () => {
  return (
    <div className="k-landing-page">
      <FrameImage />
      <section className="frame-container">
        <div className="portrait-holder">
          <div className="about-us">About Us</div>
          <h1 className="about-us1">About Us</h1>
        </div>
        <div className="panel-for-property">
          <h1 className="imran-nating">{`                 Imran Nating & Partner (INP). A law firm handles a variety of
various legal and transaction issues
complex commercial.`}</h1>
          <div className="body-btn">
            <b className="body-btn1">View More</b>
          </div>
        </div>
      </section>
      <section className="icon">
        <div className="scroling-image">
          <div className="header">
            <img
              className="image-25-icon"
              loading="eager"
              alt=""
              src="/image-25@2x.png"
            />
            <img
              className="image-59-icon"
              loading="eager"
              alt=""
              src="/image-59@2x.png"
            />
            <img
              className="image-60-icon"
              loading="eager"
              alt=""
              src="/image-60@2x.png"
            />
          </div>
        </div>
      </section>
      <section className="loremipsum">
        <div className="we-provide-facilities">
          We provide facilities to our clients in the form of providing
          consulting services regarding corporations in general, Civil,
          Bankruptcy and Postponement of Debt Payment Obligations, Market
          Capital, Banking, Companies, Employment, Arbitration, Land and
          Property.
        </div>
        <BlogTitleGoesHere />
        <Pexelsorashimazaki />
      </section>
      <BlogCardContainer />
      <ScrolingBlogContainer />
      <Notapplicablenonewnameforempty />
      <Footer />
    </div>
  );
};

export default KLandingPage;
