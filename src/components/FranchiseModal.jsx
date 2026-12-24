import React, { useState, useEffect } from "react";
import api from "../api";
import { API_URLS } from "../config/apiUrls";

const FranchiseModal = ({ franchise, onClose, onSuccess }) => {
  const isEdit = Boolean(franchise?.id);
  const [form, setForm] = useState({
    name: "",
    owner: "",
    coach: "",
    budget: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEdit) {
      setForm({
        name: franchise.name ?? "",
        owner: franchise.owner ?? "",
        coach: franchise.coach ?? "",
        budget: franchise.budget ?? "",
      });
    }
  }, [franchise, isEdit]);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const payload = {
        name: form.name,
        owner: form.owner,
        coach: form.coach,
        budget: Number(form.budget),
      };
      if (isEdit) {
        await api.put(API_URLS.franchises.byId(franchise.id), payload);
      } else {
        await api.post(API_URLS.franchises.list, payload);
      }
      onSuccess();
      onClose();
    } catch (err) {
      setError(err?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="card modal-dialog">
        <h3 style={{ marginBottom: 16 }}>
          {isEdit ? "Edit Franchise" : "Add Franchise"}
        </h3>
        <form onSubmit={submit}>
          <div className="form-group">
            <label>Name</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Owner</label>
            <input
              value={form.owner}
              onChange={(e) => setForm({ ...form, owner: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Coach</label>
            <input
              value={form.coach}
              onChange={(e) => setForm({ ...form, coach: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Budget</label>
            <input
              type="number"
              value={form.budget}
              onChange={(e) => setForm({ ...form, budget: e.target.value })}
            />
          </div>
          {error && <div className="error">{error}</div>}
          <div
            style={{
              display: "flex",
              gap: 10,
              justifyContent: "flex-end",
              marginTop: 16,
            }}
          >
            <button type="submit" disabled={loading}>
              {loading ? "Saving..." : isEdit ? "Update" : "Create"}
            </button>
            <button type="button" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FranchiseModal;