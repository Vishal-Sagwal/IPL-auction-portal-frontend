import React from "react";

const AddEditModal = (props) => {
  const {
    form,
    setForm,
    metaData,
    playerFormSubmission,
    openModal,
    setOpenModal,
    error,
    setError,
    editIndex,
    loading
  } = props;
  return (
    <div className="modal-overlay">
      <div className="card modal-dialog">
        {/* <p style={{fontSize: "20px", fontWeight: "bold"}}>Modal</p>  */}
        {/* <span><button onClick={()=> setOpenModal(false)}>Close</button></span> */}
        {/* <hr /> */}
        <form action="submit" onSubmit={playerFormSubmission}>
          <div className="form-bundle">
            <div className="form-group">
              <label htmlFor="">Name</label>
              <input
                type="text"
                name="name"
                id="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div className="form-group" style={{ width: "160px" }}>
              <label htmlFor="">Team</label>
              <select
                value={form.team}
                name="team"
                onChange={(e) => setForm({ ...form, team: e.target.value })}
              >
                <option>Select Team</option>
                {metaData?.teams?.map((t) => (
                  <option value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div className="form-group" style={{ width: "160px" }}>
              <label htmlFor="">Role</label>
              <select
                value={form.role}
                name="role"
                onChange={(e) => setForm({ ...form, role: e.target.value })}
              >
                <option>Select Role</option>
                {metaData?.roles?.map((r) => (
                  <option value={r}>{r}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="form-bundle">
            <div className="form-group">
              <label htmlFor="">Matches</label>
              <input
                type="text"
                name="matches"
                id="matches"
                value={form.matches}
                onChange={(e) => setForm({ ...form, matches: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label htmlFor="">Runs</label>
              <input
                type="text"
                name="runs"
                id="runs"
                value={form.runs}
                onChange={(e) => setForm({ ...form, runs: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label htmlFor="">Wickets</label>
              <input
                type="text"
                name="wickets"
                id="wickets"
                value={form.wickets}
                onChange={(e) => setForm({ ...form, wickets: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label htmlFor="">Base Price</label>
              <input
                type="text"
                name="base_price"
                id="base_price"
                value={form.base_price}
                onChange={(e) => setForm({ ...form, base_price: e.target.value })}
              />
            </div>
          </div>
          {error && <div className="error">{error}</div>}
          <div
            style={{
              display: "flex",
              gap: "10px",
              justifyContent: "flex-end",
              alignItems: "center",
            }}
          >
            <button disabled={loading} style={{ width: "10%" }}>
              {editIndex !== null ? "Edit" : "Add"}
            </button>
            <button onClick={() => setOpenModal(false)}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEditModal;
