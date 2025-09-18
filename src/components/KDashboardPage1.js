import { useMemo } from "react";
import "./KDashboardPage1.css";

const KDashboardPage1 = ({ propPadding }) => {
  const kDashboardPageStyle = useMemo(() => {
    return {
      padding: propPadding,
    };
  }, [propPadding]);

  return (
    <div className="k-dashboard-page1" style={kDashboardPageStyle}>
      <div className="table-item">
        <div className="blog-title-goes4">
          Blog title goes here, Nowhere else.
        </div>
        <div className="img10224jpg">img10224.jpg</div>
        <div className="nov-2023">{`16 Nov 2023 `}</div>
        <div className="nov-20231">{`20 Nov 2023 `}</div>
        <div className="tableitem-blogtitle">
          <img className="arrow-btn-icon" alt="" src="/arrow-btn.svg" />
          <img
            className="arrow-btn-icon1"
            loading="eager"
            alt=""
            src="/arrow-btn-1.svg"
          />
        </div>
      </div>
    </div>
  );
};

export default KDashboardPage1;
