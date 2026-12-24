import React from "react";

const Filters = (props) => {
  const { query, setQuery, filter, setFilter, metaData, setOpenModal } = props;
  return (
    <div className="card form-bundle">
      <div className="form-group" style={{ width: "400px" }}>
        <label htmlFor="">Search</label>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className="form-group" style={{ width: "200px" }}>
        <label htmlFor="">Filter by Team</label>
        <select
          value={filter.team}
          name="team"
          onChange={(e) => setFilter({ ...filter, team: e.target.value })}
        >
          <option value="">All</option>
          {metaData?.teams?.map((t) => (
            <option value={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="form-group" style={{ width: "200px" }}>
        <label htmlFor="">Filter by Role</label>
        <select
          value={filter.role}
          name="role"
          onChange={(e) => setFilter({ ...filter, role: e.target.value })}
        >
          <option value="">All</option>
          {metaData?.roles?.map((r) => (
            <option value={r}>{r}</option>
          ))}
        </select>
      </div>
      <div className="form-group" style={{ marginTop: "20px" }}>
        <button onClick={() => setOpenModal(true)}>Add Player</button>
      </div>
    </div>
  );
};

export default Filters;
