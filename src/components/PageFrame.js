import "./PageFrame.css";

const PageFrame = () => {
  return (
    <section className="page-frame">
      <div className="new-blog-group">
        <h1 className="new-blog1">New Blog</h1>
        <div className="homedashboardnew1">Home/Dashboard/New</div>
      </div>
      <div className="input-dropdown-frame">
        <div className="inputs-dropdowns18">
          <div className="title14">Judul</div>
          <div className="input-field17">
            <div className="field-text-goes11">Field text goes here</div>
          </div>
        </div>
        <div className="inputs-dropdowns19">
          <div className="attachment3">Sampul</div>
          <div className="input-field18">
            <div className="message4">
              <img
                className="system-icons4"
                loading="eager"
                alt=""
                src="/system-icons-2.svg"
              />
              <div className="drop-here-to-container2">
                <span>Drop here to attach or</span>
                <span className="upload2"> upload</span>
              </div>
              <div className="max-size-5gb2">Max size: 5GB</div>
            </div>
          </div>
        </div>
      </div>
      <div className="frame-with-icon">
        <img className="icon62" loading="eager" alt="" src="/icon2.svg" />
        <div className="cover-will-show1">Cover will show here.</div>
      </div>
    </section>
  );
};

export default PageFrame;
