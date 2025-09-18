import Navbar from "../components/Navbar";
import FrameWithTwoOurClients from "../components/FrameWithTwoOurClients";
import Footer from "../components/Footer";
import "./KClientsPage.css";

const KClientsPage = () => {
  return (
    <div className="k-clients-page">
      <main className="client-list-frame">
        <Navbar />
        <section className="our-clients-text">
          <FrameWithTwoOurClients />
          <div className="instance-konsultan-hukum">
            <div className="group-icon">
              <div className="rectangle-parent">
                <div className="frame-child" />
                <img className="icon1" alt="" src="/icon-22.svg" />
              </div>
              <div className="rectangle-group">
                <div className="frame-item" />
                <div className="div">1</div>
              </div>
              <div className="rectangle-container">
                <div className="frame-inner" />
                <div className="div1">2</div>
              </div>
              <div className="group-div">
                <div className="rectangle-div" />
                <div className="div2">3</div>
              </div>
              <div className="rectangle-parent1">
                <div className="frame-child1" />
                <img className="icon2" alt="" src="/icon-31.svg" />
              </div>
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
      <div className="help-frame">
        <div className="body-btn3">
          <b className="body-btn4">Get in Touch</b>
        </div>
      </div>
    </div>
  );
};

export default KClientsPage;
