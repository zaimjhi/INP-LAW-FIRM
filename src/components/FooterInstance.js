import BlogCard1 from "./BlogCard1";
import Footer from "./Footer";
import "./FooterInstance.css";

const FooterInstance = () => {
  return (
    <section className="footer-instance">
      <div className="blog-card-container1">
        <div className="notapplicable" />
        <div className="notapplicable1">
          <BlogCard1
            image25="/image-251@2x.png"
            propTop="unset"
            propLeft="unset"
            propMargin="unset"
            propPosition="unset"
            propMargin1="0"
          />
          <BlogCard1
            image25="/image-25-7@2x.png"
            propTop="unset"
            propLeft="unset"
            propMargin="unset"
            propPosition="unset"
            propMargin1="0"
          />
        </div>
      </div>
      <Footer
        propPadding="var(--padding-78xl) var(--padding-61xl)"
        propAlignSelf="stretch"
        propFlex="unset"
        propRight="0px"
      />
    </section>
  );
};

export default FooterInstance;
