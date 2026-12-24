import React, { useState, useEffect } from "react";
import api from "../api";
import { API_URLS } from "../config/apiUrls";
import FranchiseModal from "../components/FranchiseModal";

const FranchisePage = () => {
  const [franchises, setFranchises] = useState([]);
  const [activeFranchise, setActiveFranchise] = useState(null);
  const [team, setTeam] = useState([]);
  const [teamLoading, setTeamLoading] = useState(false);
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingFranchise, setEditingFranchise] = useState(null);
  const [togglingId, setTogglingId] = useState(null);

  const fetchFranchises = async () => {
    try {
      const res = await api.get(API_URLS.franchises.list, {
        params: { page: 1, limit: 100 },
      });
      const list = res.data.franchises || res.data.data || [];
      setFranchises(list);
      setActiveFranchise((prev) => {
        if (prev && list.some((f) => f.id === prev.id)) {
          return list.find((f) => f.id === prev.id);
        }
        return list[0] || null;
      });
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to load franchises");
    }
  };

  useEffect(() => {
    fetchFranchises();
  }, []);

  const fetchTeam = async (franchiseId) => {
    setTeamLoading(true);
    setError("");
    try {
      const res = await api.get(API_URLS.franchiseTeams.byId(franchiseId));
      setTeam(res.data.team || res.data.data || res.data || []);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to load team");
      setTeam([]);
    } finally {
      setTeamLoading(false);
    }
  };

  useEffect(() => {
    if (!activeFranchise) {
      setTeam([]);
      return;
    }
    fetchTeam(activeFranchise.id);
  }, [activeFranchise]);

  const handleDelete = async (franchise) => {
    if (!window.confirm(`Delete franchise "${franchise.name}"?`)) return;
    try {
      await api.delete(API_URLS.franchises.byId(franchise.id));
      if (activeFranchise?.id === franchise.id) setActiveFranchise(null);
      fetchFranchises();
    } catch (err) {
      setError(err?.response?.data?.message || "Delete failed");
    }
  };

  const handleReleasePlayer = async (teamRecord) => {
    if (!window.confirm("Release this player from the franchise?")) return;
    try {
      await api.delete(API_URLS.franchiseTeams.byId(teamRecord.id));
      fetchTeam(activeFranchise.id);
    } catch (err) {
      setError(err?.response?.data?.message || "Release failed");
    }
  };

  // Toggle Playing XI (is_active)
  const handleToggleActive = async (teamRecord) => {
    setTogglingId(teamRecord.id);
    setError("");
    try {
      await api.patch(API_URLS.franchiseTeams.byId(teamRecord.id), {
        is_active: !teamRecord.is_active,
      });
      // Optimistic update, then refresh from server
    //   setTeam((prev) =>
    //     prev.map((t) =>
    //       t.id === teamRecord.id ? { ...t, is_active: !t.is_active } : t
    //     )
    //   );
      fetchTeam(activeFranchise.id);
    } catch (err) {
      setError(err?.response?.data?.message || "Toggle failed");
    } finally {
      setTogglingId(null);
    }
  };

  return (
    <div className="container">
      {modalOpen && (
        <FranchiseModal
          franchise={editingFranchise}
          onClose={() => {
            setModalOpen(false);
            setEditingFranchise(null);
          }}
          onSuccess={fetchFranchises}
        />
      )}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 16,
          flexWrap: "wrap",
          gap: 10,
        }}
      >
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {franchises.map((f) => (
            <button
              key={f.id}
              onClick={() => setActiveFranchise(f)}
              style={{
                backgroundColor:
                  activeFranchise?.id === f.id ? "#0a84ff" : "#eee",
                color: activeFranchise?.id === f.id ? "#fff" : "#000",
                border: "1px solid #ccc",
              }}
            >
              {f.name}
            </button>
          ))}
          {franchises.length === 0 && <span>No franchises yet</span>}
        </div>

        <button
          onClick={() => {
            setEditingFranchise(null);
            setModalOpen(true);
          }}
        >
          + Add Franchise
        </button>
      </div>

      {error && <div className="error">{error}</div>}

      {activeFranchise && (
        <div className="card">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 12,
            }}
          >
            <div>
              <h3 style={{ margin: 0 }}>{activeFranchise.name}</h3>
              <small>
                Owner: {activeFranchise.owner} &middot; Coach:{" "}
                {activeFranchise.coach} &middot; Budget:{" "}
                {activeFranchise.budget}
              </small>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button
                style={{ backgroundColor: "orange" }}
                onClick={() => {
                  setEditingFranchise(activeFranchise);
                  setModalOpen(true);
                }}
              >
                Edit
              </button>
              <button
                style={{ backgroundColor: "red" }}
                onClick={() => handleDelete(activeFranchise)}
              >
                Delete
              </button>
            </div>
          </div>

          {teamLoading ? (
            <p>Loading team...</p>
          ) : team.length === 0 ? (
            <p>No players purchased by this franchise.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>S.No.</th>
                  <th>Player</th>
                  <th>Price</th>
                  <th>Playing XI</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {team.map((t, i) => (
                  <tr key={t.id}>
                    <td>{i + 1}</td>
                    <td>{t.player_name || t.player?.name || t.name}</td>
                    <td>{t.price}</td>
                    <td>
                      <ToggleSwitch
                        checked={!!t.is_active}
                        disabled={togglingId === t.id}
                        onChange={() => handleToggleActive(t)}
                      />
                    </td>
                    <td>
                      <button
                        style={{ backgroundColor: "red" }}
                        onClick={() => handleReleasePlayer(t)}
                      >
                        Release
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
};

/* ---------- Reusable toggle switch ---------- */
const ToggleSwitch = ({ checked, onChange, disabled }) => {
  return (
    <label
      style={{
        position: "relative",
        display: "inline-block",
        width: 44,
        height: 24,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.6 : 1,
      }}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        style={{ opacity: 0, width: 0, height: 0 }}
      />
      <span
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: checked ? "#28a745" : "#ccc",
          borderRadius: 24,
          transition: "background-color 0.2s",
        }}
      />
      <span
        style={{
          position: "absolute",
          top: 3,
          left: checked ? 23 : 3,
          width: 18,
          height: 18,
          backgroundColor: "#fff",
          borderRadius: "50%",
          transition: "left 0.2s",
          boxShadow: "0 1px 3px rgba(0,0,0,0.3)",
        }}
      />
    </label>
  );
};

export default FranchisePage;