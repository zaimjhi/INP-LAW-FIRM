import NavbarLogoFrame from "../components/NavbarLogoFrame";
import TextButtonBodyBtn from "../components/TextButtonBodyBtn";
import FrameComponent1 from "../components/FrameComponent1";
import FrameComponent from "../components/FrameComponent";
import Footer from "../components/Footer";
import "./KAboutPage.css";

const KAboutPage = () => {
  return (
    <div className="k-about-page">
      <NavbarLogoFrame />
      <TextButtonBodyBtn />
      <FrameComponent1 />
      <FrameComponent />
      <section className="backgroundrectangle">
        <h1 className="thorough-precise-smart">
          Thorough, Precise, Smart: Delivering Quality, Timeliness and
          Efficiency in Legal Services
        </h1>
        <div className="text-button">
          <b className="body-btn2">Get in Touch</b>
        </div>
      </section>
      <Footer
        propPadding="var(--padding-78xl) var(--padding-61xl)"
        propAlignSelf="stretch"
        propFlex="unset"
        propRight="0px"
      />
    </div>
  );
};

export default KAboutPage;
