import FRAMEParent from "../components/FRAMEParent";
import LogoFooterFrame from "../components/LogoFooterFrame";
import FrameComponent3 from "../components/FrameComponent3";
import LocalPrintShopFrame1 from "../components/LocalPrintShopFrame1";
import LogoAndContactFrame from "../components/LogoAndContactFrame";
import "./MLandingPage.css";

const MLandingPage = () => {
  return (
    <div className="m-landing-page">
      <FRAMEParent />
      <section className="we-provide-facilities-to-our-c-wrapper">
        <div className="we-provide-facilities1">
          We provide facilities to our clients in the form of providing
          consulting services regarding corporations in general, Civil,
          Bankruptcy and Postponement of Debt Payment Obligations, Market
          Capital, Banking, Companies, Employment, Arbitration, Land and
          Property.
        </div>
      </section>
      <LogoFooterFrame />
      <FrameComponent3 />
      <LocalPrintShopFrame1 />
      <div className="footer-text-button">
        <div className="text-button2">
          <div className="tiny-btn">View More</div>
        </div>
      </div>
      <LogoAndContactFrame />
    </div>
  );
};

export default MLandingPage;
