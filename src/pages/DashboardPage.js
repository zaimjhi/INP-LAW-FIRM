import Client1 from "../components/Client1";
import ArrowButton from "../components/ArrowButton";
import TableRowTitle from "../components/TableRowTitle";
import TableItem from "../components/TableItem";
import "./DashboardPage.css";

const DashboardPage = () => {
  return (
    <div className="dashboard-page">
      <Client1
        showClient={false}
        showPartnersFrame={false}
        showPtJakartaFrame={false}
        showTextFrame={false}
        showPTJakartaPropertindo={false}
        showImage36Icon={false}
        showKonsultanHukumPerusahaanC={false}
        mewakiliMendampingiAlignSelf="unset"
        mewakiliMendampingiWidth="964px"
        propRowGap="unset"
        propFlex="unset"
        propHeight="39px"
        propHeight1="unset"
        propAlignSelf="stretch"
        propAlignSelf1="stretch"
        propWidth="570px"
      />
      <header className="frame-title">
        <div className="blog-post-list">
          <h1 className="all-blog-post1">All Blog Post</h1>
          <div className="homedashboard1">Home/Dashboard</div>
        </div>
      </header>
      <div className="filter-icon">
        <div className="inputs-dropdowns8">
          <div className="input-field7">
            <div className="country-selector">
              <img className="table-item-icon" alt="" src="/vector.svg" />
            </div>
            <div className="number-field">
              <div className="search-here">Search here</div>
            </div>
          </div>
        </div>
      </div>
      <ArrowButton />
      <div className="table-row">
        <div className="blog-title">
          <div className="vector-arrow">
            <b className="title8">Title</b>
            <img
              className="title-frame-icon"
              alt=""
              src="/last-updated-action.svg"
            />
          </div>
          <div className="frame-parent2">
            <div className="cover-wrapper">
              <b className="cover1">Cover</b>
            </div>
            <b className="date-upload1">Date Upload</b>
            <div className="last-updated-wrapper">
              <b className="last-updated1">Last Updated</b>
            </div>
            <b className="action1">Action</b>
          </div>
        </div>
      </div>
      <TableRowTitle />
      <section className="load-more-text-wrapper">
        <div className="load-more-text">
          <TableItem />
          <TableItem />
          <TableItem />
        </div>
      </section>
      <div className="load-more-btn">
        <div className="data-container">
          <div className="rectangle-shape" />
          <div className="load-more1">Load More</div>
        </div>
        <img className="icon14" loading="eager" alt="" src="/icon-11.svg" />
      </div>
    </div>
  );
};

export default DashboardPage;
