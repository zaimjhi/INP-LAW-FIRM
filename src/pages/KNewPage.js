import FrameComponent2 from "../components/FrameComponent2";
import "./KNewPage.css";

const KNewPage = () => {
  return (
    <div className="k-new-page">
      <div className="new-blog-parent">
        <h1 className="new-blog">New Blog</h1>
        <div className="homedashboardnew">Home/Dashboard/New</div>
      </div>
      <FrameComponent2 />
      <section className="frame-parent">
        <div className="rectangle-parent2">
          <div className="frame-child3" />
          <h1 className="the-title-will">
            The title will filled in automatically from the form
          </h1>
          <div className="type-the-content">Type the content here..</div>
        </div>
        <div className="title-icon">
          <img className="icon4" alt="" src="/icon.svg" />
          <div className="save-this-post">Save this post</div>
        </div>
      </section>
    </div>
  );
};

export default KNewPage;
