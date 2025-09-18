import Client1 from "../components/Client1";
import PTJakartaInstance from "../components/PTJakartaInstance";
import FrameComponent12 from "../components/FrameComponent12";
import "./ClientsPage.css";

const ClientsPage = () => {
  return (
    <div className="clients-page">
      <Client1
        showClient={false}
        showPartnersFrame={false}
        showPtJakartaFrame={false}
        showTextFrame={false}
        showPTJakartaPropertindo={false}
        showImage36Icon={false}
        showKonsultanHukumPerusahaanC={false}
        mewakiliMendampingiAlignSelf="unset"
        mewakiliMendampingiWidth="964px"
        propRowGap="unset"
        propFlex="unset"
        propHeight="39px"
        propHeight1="unset"
        propAlignSelf="stretch"
        propAlignSelf1="stretch"
        propWidth="570px"
      />
      <section className="frame-b-parent">
        <div className="frame-b">
          <div className="navbar3">
            <header className="frame-d">
              <img
                className="frame-d-child"
                loading="eager"
                alt=""
                src="/group-302@2x.png"
              />
              <img className="icon12" alt="" src="/icon.svg" />
            </header>
          </div>
        </div>
        <div className="footer-frame1">
          <div className="our-clients-parent">
            <h1 className="our-clients">Our Clients</h1>
            <div className="our-clients1">Our Clients</div>
          </div>
        </div>
        <div className="imran-nating-partners-exper-wrapper">
          <h1 className="imran-nating2">{`Imran Nating & Partners' Expertise in Client Engagement.`}</h1>
        </div>
        <PTJakartaInstance />
      </section>
      <FrameComponent12 />
    </div>
  );
};

export default ClientsPage;
