import { useMemo } from "react";
import "./Footer.css";

const Footer = ({ propPadding, propAlignSelf, propFlex, propRight }) => {
  const footerStyle = useMemo(() => {
    return {
      padding: propPadding,
      alignSelf: propAlignSelf,
      flex: propFlex,
    };
  }, [propPadding, propAlignSelf, propFlex]);

  const backgroundStyle = useMemo(() => {
    return {
      right: propRight,
    };
  }, [propRight]);

  return (
    <footer className="footer1" style={footerStyle}>
      <div className="background" style={backgroundStyle} />
      <div className="info-frame" />
      <div className="twitter">
        <div className="footer-background">
          <img
            className="logo01-icon"
            loading="eager"
            alt=""
            src="/logo01@2x.png"
          />
          <div className="info-frame1">
            <div className="information">
              <div className="round-place-px">
                <div className="faulconer-drive1">
                  <img
                    className="round-place-24px-icon1"
                    loading="eager"
                    alt=""
                    src="/roundplace24px@2x.png"
                  />
                  <div className="faulconer-drive2">
                    <p className="imran-nating3">{`Imran Nating & Partners Law Office`}</p>
                    <p className="multika-building-suite1">
                      Multika Building, Suite 415, 4th Floor
                    </p>
                    <p className="jl-mampang-prapatan1">
                      Jl. Mampang Prapatan Raya Kavling 71-73, Jakarta Selatan –
                      12790
                    </p>
                  </div>
                </div>
                <div className="frame-with-phone-number">
                  <div className="contact-info-frame">
                    <img
                      className="round-phone-24px-icon1"
                      loading="eager"
                      alt=""
                      src="/roundphone24px.svg"
                    />
                    <div className="local-print-shop-frame">
                      <div className="social-media-frame">021-7991457</div>
                    </div>
                  </div>
                  <div className="contact-info-frame1">
                    <img
                      className="round-local-printshop-24px-icon1"
                      loading="eager"
                      alt=""
                      src="/roundlocalprintshop24px@2x.png"
                    />
                    <div className="wrapper">
                      <div className="div10">021-7975108</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="social">
                <div className="logo-frame3">
                  <div className="social-media1">Social Media</div>
                </div>
                <div className="social-icons">
                  <img
                    className="youtube-color1-icon1"
                    loading="eager"
                    alt=""
                    src="/youtube-color1@2x.png"
                  />
                  <img
                    className="instagram-black1-icon1"
                    loading="eager"
                    alt=""
                    src="/instagram-black1@2x.png"
                  />
                  <img
                    className="googleplus-black1-icon1"
                    loading="eager"
                    alt=""
                    src="/googleplus-black1@2x.png"
                  />
                  <img
                    className="linkedin-black1-icon1"
                    loading="eager"
                    alt=""
                    src="/linkedin-black1@2x.png"
                  />
                  <img
                    className="social-icons-child"
                    alt=""
                    src="/group-29@2x.png"
                  />
                  <div className="twitter-black11">
                    <div className="unused-frames" />
                    <img
                      className="twitter-icon1"
                      loading="eager"
                      alt=""
                      src="/twitter.svg"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-container">
          <div className="unused-frames1" />
          <div className="unused-frames2">
            <div className="about-us-contact-help">
              <div className="contact-us2">
                <div className="about-us2">About us</div>
                <div className="contact-us3">Contact us</div>
                <div className="help">Blogs</div>
              </div>
            </div>
            <div className="copyright-2018">Copyright © 2024</div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
