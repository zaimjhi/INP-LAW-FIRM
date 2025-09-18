import "./TextButtonBodyBtn.css";

const TextButtonBodyBtn = () => {
  return (
    <section className="text-button-body-btn">
      <div className="footer-background1">
        <div className="frame-about-us-contact-us-help">
          <div className="about-us3">About Us</div>
          <h1 className="about-us4">About Us</h1>
        </div>
        <div className="frame-faulconer-drive">
          <h1 className="get-to-know">
            {" "}
            Get to know about our boutique law firm
          </h1>
          <div className="frame-roundlocalprintshoppx">
            <div className="imran-nating-container">
              <b>{`Imran Nating & Partners Law Office`}</b>
              <span>{` (hereinafter referred as “INP”) was founded by `}</span>
              <b>Imran Nating, S.H., M.H.</b>
              <span>
                , and is a boutique law firm with deep-understanding about legal
                issues in resolving complex commercial transactions.
              </span>
            </div>
            <div className="twitter-icon2">
              <div className="video-play">
                <div className="image-22" />
                <img className="image-23-icon" alt="" src="/image-23@2x.png" />
                <img
                  className="polygon-shape-icon"
                  loading="eager"
                  alt=""
                  src="/polygon-1.svg"
                />
              </div>
              <div className="our-boutique-law-container">
                <p className="our-boutique-law">
                  Our boutique law firm have been involved in a wide scope of
                  legal issues. Of course, we are able to provide a thorough
                  knowledge of the alloys, a fundamental law of capabilities. We
                  have uniquely positioned itself in the market, unlike other
                  firms, the growth pace of large firms as they did is not our
                  main goal. Instead, we choose to be a boutique firm. Our main
                  concern is the quality, timeliness, and efficiency of the
                  intelligent services.
                </p>
                <p className="blank-line2">&nbsp;</p>
                <p className="big-client-choose">
                  Big client choose lawyer from large firm. However, we are
                  confident that a boutique firm was able to provide more
                  personalized service to the needs of the client without
                  reducing its quality. In this sense, comparing size becomes
                  very irrelevant. In some cases, the client is only seeking the
                  expertise of individuals or certain groups which he held since
                  a good history of great works.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TextButtonBodyBtn;
