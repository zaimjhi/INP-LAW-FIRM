import BackgroundFooter from "./BackgroundFooter";
import LocalPrintShopFrame from "./LocalPrintShopFrame";
import Maincontentcontainer from "./Maincontentcontainer";
import "./LogoAndContactFrame.css";

const LogoAndContactFrame = () => {
  return (
    <section className="logo-and-contact-frame">
      <div className="pexels-sora-shimazaki-5668835-parent">
        <img
          className="pexels-sora-shimazaki-5668835-icon1"
          loading="eager"
          alt=""
          src="/pexelssorashimazaki5668835-11@2x.png"
        />
        <div className="letssolve-together-text">
          <div className="lets-solve-your1">Lets solve your problem</div>
          <h1 className="together1">Together</h1>
        </div>
        <div className="text-button13">
          <div className="tiny-btn9">Get in Touch</div>
        </div>
      </div>
      <div className="footer2">
        <div className="background1" />
        <BackgroundFooter />
        <LocalPrintShopFrame />
        <Maincontentcontainer />
      </div>
    </section>
  );
};

export default LogoAndContactFrame;
