import TextFrame1 from "../components/TextFrame1";
import FooterInstance from "../components/FooterInstance";
import "./KBlogPage.css";

const KBlogPage = () => {
  return (
    <div className="k-blog-page">
      <section className="main-frame">
        <img className="sub-title-frame" alt="" src="/sub-title-frame@2x.png" />
      </section>
      <TextFrame1 />
      <FooterInstance />
      <div className="body-btn-wrapper">
        <div className="body-btn18">
          <b className="body-btn19">Get in Touch</b>
        </div>
      </div>
      <header className="navbar">
        <img
          className="navbar-child"
          loading="eager"
          alt=""
          src="/group-30@2x.png"
        />
        <nav className="texthover-parent">
          <div className="texthover">
            <h2 className="texthover1">About</h2>
          </div>
          <div className="texthover2">
            <h2 className="texthover3">Clients</h2>
          </div>
          <div className="texthover4">
            <h2 className="texthover5">Blogs</h2>
          </div>
        </nav>
        <div className="chng-leng-btn">
          <img className="icon7" alt="" src="/icon-32.svg" />
          <b className="eng">ENG</b>
          <img className="icon8" alt="" src="/icon-4.svg" />
        </div>
      </header>
    </div>
  );
};

export default KBlogPage;
