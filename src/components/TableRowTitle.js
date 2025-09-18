import TableItem from "./TableItem";
import "./TableRowTitle.css";

const TableRowTitle = () => {
  return (
    <section className="table-row-title">
      <div className="table-row-item">
        <TableItem />
        <TableItem />
        <TableItem />
        <TableItem />
      </div>
    </section>
  );
};

export default TableRowTitle;
