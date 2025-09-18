import Client1 from "../components/Client1";
import "./LoginPage.css";

const LoginPage = () => {
  return (
    <div className="login-page">
      <div className="navbar4">
        <header className="frame-header">
          <img
            className="frame-child13"
            loading="eager"
            alt=""
            src="/group-302@2x.png"
          />
          <img className="icon13" alt="" src="/icon.svg" />
        </header>
      </div>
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
      <form className="input-dropdowns-frame">
        <h1 className="login-admin1">Login Admin</h1>
        <div className="inputs-dropdowns6">
          <div className="title6">username</div>
          <div className="input-field5">
            <div className="field-text-goes4">Field text goes here</div>
          </div>
        </div>
        <div className="inputs-dropdowns7">
          <div className="title7">password</div>
          <div className="input-field6">
            <div className="field-text-goes5">Field text goes here</div>
          </div>
        </div>
        <div className="text-button4">
          <b className="tiny-btn2">Continue</b>
        </div>
      </form>
    </div>
  );
};

export default LoginPage;
