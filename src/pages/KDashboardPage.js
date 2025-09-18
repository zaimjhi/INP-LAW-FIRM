import FrameTitleIcon from "../components/FrameTitleIcon";
import KDashboardPage1 from "../components/KDashboardPage1";
import "./KDashboardPage.css";

const KDashboardPage = () => {
  return (
    <div className="k-dashboard-page">
      <div className="all-blog-post-wrapper">
        <h1 className="all-blog-post">All Blog Post</h1>
      </div>
      <div className="inputs-dropdowns5">
        <div className="homedashboard">Home/Dashboard</div>
      </div>
      <FrameTitleIcon />
      <div className="cover-frame">
        <div className="title4">
          <b className="title5">Title</b>
          <img
            className="last-updated-action"
            alt=""
            src="/last-updated-action.svg"
          />
        </div>
        <div className="frame-div">
          <div className="rectangle">
            <b className="cover">Cover</b>
          </div>
          <b className="date-upload">Date Upload</b>
          <div className="rectangle1">
            <b className="last-updated">Last Updated</b>
          </div>
          <b className="action">Action</b>
        </div>
      </div>
      <KDashboardPage1 />
      <KDashboardPage1 propPadding="0px var(--padding-xl) var(--padding-8xs)" />
      <KDashboardPage1 propPadding="0px var(--padding-xl) var(--padding-8xs)" />
      <KDashboardPage1 propPadding="0px var(--padding-xl) var(--padding-8xs)" />
      <KDashboardPage1 propPadding="0px var(--padding-xl) var(--padding-8xs)" />
      <KDashboardPage1 propPadding="0px var(--padding-xl) var(--padding-8xs)" />
      <KDashboardPage1 propPadding="0px var(--padding-xl) var(--padding-27xl)" />
      <main className="frame-main">
        <div className="frame-child2" />
        <div className="load-more">Load More</div>
        <img className="icon3" loading="eager" alt="" src="/icon-11.svg" />
      </main>
      <div className="filter-btn">
        <div className="body-btn13">
          <b className="body-btn14">Get in Touch</b>
        </div>
      </div>
    </div>
  );
};

export default KDashboardPage;
