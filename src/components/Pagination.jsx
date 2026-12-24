import React from "react";

const Pagination = (props) => {

  const {pagination, setPagination} = props

  return (
    <div
      style={{
        marginTop: "20px",
        display: "flex",
        justifyContent: "flex-end",
        alignItems: "center",
        gap: "10px",
      }}
    >
      <button
        style={{ marginRight: "5px" }}
        disabled={pagination.page == 1? true:false}
        onClick={() => setPagination((p) => ({ ...p, page: p.page - 1 }))}
      >
        Prev
      </button>
      {pagination.page} of total Pages {pagination.totalPages}
      <button
        style={{ marginLeft: "5px" }}
        disabled={pagination.page == pagination.totalPages? true:false}
        onClick={() => setPagination((p) => ({ ...p, page: p.page + 1 }))}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
