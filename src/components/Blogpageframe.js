import "./Blogpageframe.css";

const Blogpageframe = () => {
  return (
    <header className="blogpageframe">
      <div className="navbar8">
        <img
          className="logo-1-icon2"
          loading="eager"
          alt=""
          src="/logo-1@2x.png"
        />
        <div className="top-frame">
          <div className="texthover21">
            <h1 className="texthover22">About</h1>
          </div>
          <div className="texthover23">
            <h1 className="texthover24">Clients</h1>
          </div>
          <div className="texthover25">
            <h1 className="texthover26">Blogs</h1>
          </div>
        </div>
        <div className="chng-leng-btn4">
          <img className="icon35" alt="" src="/icon.svg" />
          <b className="eng2">LOGIN</b>
          <img className="icon36" alt="" src="/icon-1.svg" />
        </div>
      </div>
      <div className="chng-leng-btn5">
        <img className="icon37" alt="" src="/icon.svg" />
        <b className="eng3">ENG</b>
        <img className="icon38" alt="" src="/icon-1.svg" />
      </div>
    </header>
  );
};

export default Blogpageframe;
