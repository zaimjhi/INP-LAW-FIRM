import { useMemo } from "react";
import "./Footer1.css";

const Footer1 = ({ propGap, propGap1 }) => {
  const logoframeStyle = useMemo(() => {
    return {
      gap: propGap,
    };
  }, [propGap]);

  const aboutusframeStyle = useMemo(() => {
    return {
      gap: propGap1,
    };
  }, [propGap1]);

  return (
    <footer className="footer3">
      <div className="background2" />
      <div className="locationinfo">
        <div className="logo01-group">
          <img
            className="logo01-icon2"
            loading="eager"
            alt=""
            src="/logo011@2x.png"
          />
          <div className="socialmediatext" />
        </div>
        <div className="round-place-24px-parent">
          <img
            className="round-place-24px-icon3"
            loading="eager"
            alt=""
            src="/roundplace24px@2x.png"
          />
          <div className="faulconer-drive4">
            <p className="imran-nating7">{`Imran Nating & Partners Law Office`}</p>
            <p className="multika-building-suite3">
              Multika Building, Suite 415, 4th Floor
            </p>
            <p className="jl-mampang-prapatan3">
              Jl. Mampang Prapatan Raya Kavling 71-73, Jakarta Selatan – 12790
            </p>
          </div>
        </div>
      </div>
      <div className="footercontent">
        <div className="logoframe-parent">
          <div className="logoframe" style={logoframeStyle}>
            <div className="contactinfoframe">
              <div className="round-phone-24px-group">
                <img
                  className="round-phone-24px-icon3"
                  loading="eager"
                  alt=""
                  src="/roundphone24px.svg"
                />
                <div className="container">
                  <div className="div13">021-7991457</div>
                </div>
              </div>
              <div className="social-media3">Social Media</div>
            </div>
            <div className="round-local-printshop-24px-parent">
              <img
                className="round-local-printshop-24px-icon3"
                loading="eager"
                alt=""
                src="/roundlocalprintshop24px@2x.png"
              />
              <div className="helptextframe-wrapper">
                <div className="helptextframe">021-7975108</div>
              </div>
            </div>
          </div>
          <img
            className="frame-child21"
            loading="eager"
            alt=""
            src="/group-39@2x.png"
          />
        </div>
      </div>
      <div className="footerbackgroundrectangle">
        <div className="aboutuscontactusgroup" />
        <div className="footercopyrighttextframe">
          <div className="aboutuscontactus">
            <div className="aboutusframe" style={aboutusframeStyle}>
              <div className="about-us10">About us</div>
              <div className="contact-us5">Contact us</div>
            </div>
            <div className="copyright-20182">Copyright © 2024</div>
          </div>
          <div className="help2">Blogs</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer1;
