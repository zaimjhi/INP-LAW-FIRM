import Navbar from "../components/Navbar";
import "./KLoginPage.css";

const KLoginPage = () => {
  return (
    <div className="k-login-page">
      <main className="navbar-component">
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
        <form className="inputs-dropdowns-frame">
          <h1 className="login-admin">Login Admin</h1>
          <div className="inputs-dropdowns3">
            <div className="title2">username</div>
            <div className="input-field3">
              <div className="field-text-goes2">Field text goes here</div>
            </div>
          </div>
          <div className="inputs-dropdowns4">
            <div className="title3">password</div>
            <div className="input-field4">
              <div className="field-text-goes3">Field text goes here</div>
            </div>
          </div>
          <div className="body-btn9">
            <b className="body-btn10">Continue</b>
          </div>
        </form>
      </main>
      <div className="background-frame">
        <div className="body-btn11">
          <b className="body-btn12">Get in Touch</b>
        </div>
      </div>
    </div>
  );
};

export default KLoginPage;
