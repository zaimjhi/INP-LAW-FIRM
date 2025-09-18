import FrameDropdowns from "../components/FrameDropdowns";
import TextFrame from "../components/TextFrame";
import "./KEditPage.css";

const KEditPage = () => {
  return (
    <div className="k-edit-page">
      <section className="frame-input-editor-wrapper">
        <div className="frame-input-editor">
          <h1 className="edit-blog">Edit Blog</h1>
          <div className="homedashboardedit">Home/Dashboard/Edit</div>
        </div>
      </section>
      <FrameDropdowns />
      <TextFrame />
    </div>
  );
};

export default KEditPage;
