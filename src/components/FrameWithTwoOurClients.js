import Client1 from "./Client1";
import Client from "./Client";
import "./FrameWithTwoOurClients.css";

const FrameWithTwoOurClients = () => {
  return (
    <div className="frame-with-two-our-clients">
      <div className="frame-with-text">
        <div className="our-clients2">Our Clients</div>
        <div className="our-clients3">Our Clients</div>
      </div>
      <div className="background-rectangle2">
        <h1 className="imran-nating4">{`      Imran Nating & Partners' Expertise in Client Engagement.`}</h1>
        <div className="konsultan-hukum-retainer-text">
          <div className="group-icon1" />
          <Client1
            showClient
            showPartnersFrame
            showPtJakartaFrame
            showTextFrame
            showPTJakartaPropertindo
            showImage36Icon
            showKonsultanHukumPerusahaanC
          />
          <div className="group-icon2" />
          <Client
            clientFrame="02"
            pTJakartaPropertindoPerse="PT Angkasa Pura Solusi"
            image36="/image-36-1@2x.png"
          />
          <div className="group-icon3" />
          <Client
            clientFrame="03"
            pTJakartaPropertindoPerse="PT Indonesia Ferry Properti"
            image36="/image-36-2@2x.png"
            propPadding="0px 0px 0px 0px"
            propMinWidth="422px"
            propHeight="unset"
          />
          <div className="group-icon4" />
          <Client
            clientFrame="04"
            pTJakartaPropertindoPerse="PT Pertamina EP"
            image36="/image-36-3@2x.png"
            propPadding="0px 0px 0px 0px"
            propMinWidth="424px"
            propHeight="39px"
          />
          <div className="group-icon5" />
          <Client
            clientFrame="05"
            pTJakartaPropertindoPerse="PT Angkasa Pura II (Persero)"
            image36="/image-36-4@2x.png"
            propPadding="0px 0px 0px 0px"
            propMinWidth="422px"
            propHeight="unset"
          />
          <div className="group-icon6" />
          <Client
            clientFrame="06"
            pTJakartaPropertindoPerse="PT Pembangunan Jaya Ancol TBK"
            image36="/image-36-5@2x.png"
            propPadding="0px 0px 0px 0px"
            propMinWidth="unset"
            propHeight="unset"
          />
          <div className="group-icon7" />
          <Client
            clientFrame="07"
            pTJakartaPropertindoPerse="PT Pembangunan Perumahan Tbk"
            image36="/image-36-6@2x.png"
            propPadding="0px 0px 0px 0px"
            propMinWidth="unset"
            propHeight="unset"
          />
          <div className="group-icon8" />
          <Client
            clientFrame="08"
            pTJakartaPropertindoPerse="PT Antam (Persero) Tbk"
            image36="/image-36-7@2x.png"
            propPadding="0px 0px 0px 0px"
            propMinWidth="424px"
            propHeight="unset"
          />
          <div className="group-icon9" />
          <Client
            clientFrame="09"
            pTJakartaPropertindoPerse="PT Humpuss Pengelolaan Minyak"
            image36="/image-36-8@2x.png"
            propPadding="0px 0px 0px 0px"
            propMinWidth="unset"
            propHeight="unset"
          />
          <div className="group-icon10" />
          <Client
            clientFrame="10"
            pTJakartaPropertindoPerse="PT Bakrie Telekom Tbk"
            image36="/image-36-9@2x.png"
            propPadding="unset"
            propMinWidth="419px"
            propHeight="39px"
          />
        </div>
      </div>
    </div>
  );
};

export default FrameWithTwoOurClients;
