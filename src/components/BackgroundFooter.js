import "./BackgroundFooter.css";

const BackgroundFooter = () => {
  return (
    <div className="background-footer">
      <div className="logo01-parent">
        <img
          className="logo01-icon1"
          loading="eager"
          alt=""
          src="/logo011@2x.png"
        />
        <div className="rectangle-frame1" />
      </div>
      <div className="address-frame">
        <img
          className="round-place-24px-icon2"
          loading="eager"
          alt=""
          src="/roundplace24px@2x.png"
        />
        <div className="faulconer-drive3">
          <p className="imran-nating6">{`Imran Nating & Partners Law Office`}</p>
          <p className="multika-building-suite2">
            Multika Building, Suite 415, 4th Floor
          </p>
          <p className="jl-mampang-prapatan2">
            Jl. Mampang Prapatan Raya Kavling 71-73, Jakarta Selatan – 12790
          </p>
        </div>
      </div>
    </div>
  );
};

export default BackgroundFooter;
