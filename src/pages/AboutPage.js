import FrameComponent8 from "../components/FrameComponent8";
import FrameComponent7 from "../components/FrameComponent7";
import FrameComponent6 from "../components/FrameComponent6";
import FrameComponent5 from "../components/FrameComponent5";
import FrameComponent4 from "../components/FrameComponent4";
import "./AboutPage.css";

const AboutPage = () => {
  return (
    <div className="about-page">
      <div className="navbar1">
        <header className="frame-group">
          <img
            className="frame-child11"
            loading="eager"
            alt=""
            src="/group-302@2x.png"
          />
          <img className="icon9" alt="" src="/icon.svg" />
        </header>
      </div>
      <FrameComponent8 />
      <FrameComponent7 />
      <FrameComponent6 />
      <FrameComponent5 />
      <FrameComponent4 />
    </div>
  );
};

export default AboutPage;
