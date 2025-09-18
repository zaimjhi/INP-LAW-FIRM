import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./KContactPage.css";

const KContactPage = () => {
  return (
    <div className="k-contact-page">
      <main className="contact-page-frame">
        <Navbar
          frameNavbarFlex="unset"
          frameNavbarAlignSelf="stretch"
          frameNavbarTop="0"
          frameNavbarPosition="sticky"
          textHoverMargin="0"
          textHoverMargin1="0"
          iconMargin="0"
          chngLengBtnHeight="unset"
          chngLengBtnWidth="unset"
          chngLengBtnPadding="var(--padding-3xs) var(--padding-3xl) var(--padding-3xs) var(--padding-lg)"
          eNGHeight="unset"
          eNGWidth="unset"
        />
        <section className="navbar-instance">
          <div className="text-hover-text">
            <h1 className="contact-us">Contact Us</h1>
            <div className="contact-us1">Contact Us</div>
          </div>
          <div className="say-hi-and-lets-talk-about-yo-parent">
            <h1 className="say-hi-and">
              {" "}
              Say Hi, and lets talk about your problem.
            </h1>
            <div className="roundphonepx-rectangle">
              <div className="empower-your-legal-journey-wit-parent">
                <div className="empower-your-legal">{`Empower Your Legal Journey with Imran Nating & Partners. Contact us today to unlock tailored legal solutions crafted for your success.`}</div>
                <div className="round-button-with-text-parent">
                  <div className="round-button-with-text">
                    <img
                      className="round-place-24px-icon"
                      loading="eager"
                      alt=""
                      src="/roundplace24px1@2x.png"
                    />
                    <img
                      className="round-phone-24px-icon"
                      loading="eager"
                      alt=""
                      src="/roundphone24px1.svg"
                    />
                  </div>
                  <div className="social-media-links-frame">
                    <div className="faulconer-drive">
                      <p className="imran-nating1">{`Imran Nating & Partners Law Office`}</p>
                      <p className="multika-building-suite">
                        Multika Building, Suite 415, 4th Floor
                      </p>
                      <p className="jl-mampang-prapatan">
                        Jl. Mampang Prapatan Raya Kavling 71-73, Jakarta Selatan
                        – 12790
                      </p>
                    </div>
                    <div className="logo-and-text-frame">
                      <div className="navbar-instance1">021-7991457</div>
                      <div className="background-rectangle">
                        <img
                          className="round-local-printshop-24px-icon"
                          loading="eager"
                          alt=""
                          src="/roundlocalprintshop24px1@2x.png"
                        />
                        <div className="round-phonepx-frame-wrapper">
                          <div className="round-phonepx-frame">021-7975108</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="footer-frame">
                <div className="social-media-text">
                  <div className="social-media">Social Media</div>
                </div>
                <div className="social-media-colors">
                  <img
                    className="youtube-color1-icon"
                    loading="eager"
                    alt=""
                    src="/youtube-color11@2x.png"
                  />
                  <img
                    className="instagram-black1-icon"
                    loading="eager"
                    alt=""
                    src="/instagram-black11@2x.png"
                  />
                  <img
                    className="googleplus-black1-icon"
                    loading="eager"
                    alt=""
                    src="/googleplus-black11@2x.png"
                  />
                  <img
                    className="linkedin-black1-icon"
                    loading="eager"
                    alt=""
                    src="/linkedin-black11@2x.png"
                  />
                  <img
                    className="social-media-colors-child"
                    alt=""
                    src="/group-29@2x.png"
                  />
                  <div className="twitter-black1">
                    <div className="about-us-contact-help-group" />
                    <img
                      className="twitter-icon"
                      loading="eager"
                      alt=""
                      src="/twitter1.svg"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="message-text-input">
              <h1 className="find-us-on">Find us on maps</h1>
              <img
                className="message-text-input-child"
                loading="eager"
                alt=""
                src="/group-38.svg"
              />
            </div>
            <div className="logo-frame-with-background">
              <h1 className="send-us-a">Send us a Message</h1>
              <form className="contact-us-frame">
                <div className="inputs-container">
                  <div className="title-input-field">
                    <div className="inputs-dropdowns">
                      <div className="title">Full Name</div>
                      <div className="input-field">
                        <div className="field-text-goes">
                          Field text goes here
                        </div>
                      </div>
                    </div>
                    <div className="inputs-dropdowns1">
                      <div className="title1">Email</div>
                      <div className="input-field1">
                        <div className="field-text-goes1">
                          Field text goes here
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="inputs-dropdowns2">
                    <div className="message">Message</div>
                    <div className="input-field2">
                      <div className="message-text-goes">
                        Message text goes here
                      </div>
                    </div>
                  </div>
                </div>
                <div className="body-btn5">
                  <b className="body-btn6">Send Now</b>
                </div>
              </form>
            </div>
          </div>
        </section>
        <Footer
          propPadding="var(--padding-78xl) var(--padding-61xl)"
          propAlignSelf="stretch"
          propFlex="unset"
          propRight="0px"
        />
      </main>
      <div className="logo-frame1">
        <div className="body-btn7">
          <b className="body-btn8">Get in Touch</b>
        </div>
      </div>
    </div>
  );
};

export default KContactPage;
