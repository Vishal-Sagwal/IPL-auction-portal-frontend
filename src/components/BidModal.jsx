import React, { useState, useEffect } from "react";
import api from "../api";
import { API_URLS } from "../config/apiUrls";

const BidModal = ({
  mode,
  player,
  teamRecord,       // existing team row when editing
  franchises,
  onClose,
  onSuccess,
}) => {
  const [form, setForm] = useState({
    franchise_id: "",
    price: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (mode === "edit" && teamRecord) {
      setForm({
        franchise_id: teamRecord.franchise_id ?? "",
        price: teamRecord.price ?? "",
      });
    } else if (player) {
      setForm({
        franchise_id: "",
        price: player.base_price ?? "",
      });
    }
  }, [mode, player, teamRecord]);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "bid") {
        await api.post(API_URLS.franchiseTeams.list, {
          franchise_id: Number(form.franchise_id),
          player_id: player.id,
          price: Number(form.price),
        });
      } else {
        await api.patch(API_URLS.franchiseTeams.byId(teamRecord.id), {
          price: Number(form.price),
          franchise_id: Number(form.franchise_id)
        });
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
          {mode === "bid" ? "Bid for Player" : "Update Purchase"}
        </h3>
        <p style={{ marginBottom: 12 }}>
          <strong>Player:</strong> {player?.name}
        </p>

        <form onSubmit={submit}>
          <div className="form-group">
            <label>Franchise</label>
            <select
              value={form.franchise_id}
            //   disabled={mode === "edit"}
              onChange={(e) =>
                setForm({ ...form, franchise_id: e.target.value })
              }
            >
              <option value="">Select Franchise</option>
              {franchises?.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Price</label>
            <input
              type="number"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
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
              {loading ? "Saving..." : mode === "bid" ? "Confirm Bid" : "Update"}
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

export default BidModal;