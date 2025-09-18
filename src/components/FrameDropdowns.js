import InputsDropdowns from "./InputsDropdowns";
import "./FrameDropdowns.css";

const FrameDropdowns = () => {
  return (
    <section className="frame-dropdowns">
      <div className="inputs-group">
        <div className="inputs-dropdowns12">
          <div className="title10">Judul</div>
          <div className="input-field11">
            <div className="field-text-goes7">Field text goes here</div>
          </div>
        </div>
        <InputsDropdowns />
      </div>
      <div className="main-frame1">
        <img
          className="pexels-katrin-bolovtsova-60774-icon1"
          loading="eager"
          alt=""
          src="/pexelskatrinbolovtsova6077447@2x.png"
        />
      </div>
    </section>
  );
};

export default FrameDropdowns;
