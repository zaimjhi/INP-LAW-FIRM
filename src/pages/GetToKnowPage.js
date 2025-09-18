import Navbar from "../components/Navbar";
import GetToKnowText from "../components/GetToKnowText";
import Footer from "../components/Footer";
import "./GetToKnowPage.css";

const GetToKnowPage = () => {
  return (
    <div className="get-to-know-page">
      <main className="logo-frame">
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
        <section className="secondary-info-frame">
          <GetToKnowText />
        </section>
      </main>
      <Footer
        propPadding="var(--padding-78xl) var(--padding-61xl)"
        propAlignSelf="stretch"
        propFlex="unset"
        propRight="0px"
      />
    </div>
  );
};

export default GetToKnowPage;
