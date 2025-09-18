import "./TableItem.css";

const TableItem = () => {
  return (
    <div className="table-item1">
      <div className="blog-title-goes10">
        Blog title goes here, Nowhere else.
      </div>
      <div className="img10224jpg1">img10224.jpg</div>
      <div className="nov-20232">{`16 Nov 2023 `}</div>
      <div className="nov-20233">{`20 Nov 2023 `}</div>
      <div className="arrow-btn-parent">
        <img
          className="arrow-btn-icon2"
          loading="eager"
          alt=""
          src="/arrow-btn.svg"
        />
        <img
          className="arrow-btn-icon3"
          loading="eager"
          alt=""
          src="/arrow-btn-1.svg"
        />
      </div>
    </div>
  );
};

export default TableItem;
