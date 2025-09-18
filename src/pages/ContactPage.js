import Client1 from "../components/Client1";
import FrameComponent15 from "../components/FrameComponent15";
import FrameComponent14 from "../components/FrameComponent14";
import FrameComponent13 from "../components/FrameComponent13";
import Footer2 from "../components/Footer2";
import "./ContactPage.css";

const ContactPage = () => {
  return (
    <div className="contact-page">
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
      <FrameComponent15 />
      <FrameComponent14 />
      <section className="find-us-on-maps-parent">
        <h2 className="find-us-on1">Find us on maps</h2>
        <div className="frame-wrapper1">
          <img
            className="frame-child12"
            loading="eager"
            alt=""
            src="/group-381.svg"
          />
        </div>
      </section>
      <FrameComponent13 />
      <Footer2 />
    </div>
  );
};

export default ContactPage;
