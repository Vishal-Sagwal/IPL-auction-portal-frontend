import React, { useState, useEffect } from "react";
import { useUser } from "../hooks/useUser";
import { API_URLS } from "../config/apiUrls";
import api from "../api";
import Pagination from "../components/Pagination";
import Filters from "../components/Filters";
import AddEditModal from "../components/AddEditModal";
import BidModal from "../components/BidModal";

const Dashboard = () => {
  const [form, setForm] = useState({
    name: "",
    role: "",
    team: "",
    matches: "",
    runs: "",
    wickets: "",
    base_price: "",
  });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [metaData, setMetaData] = useState({});
  const [players, setPlayers] = useState([]);
  const [franchises, setFranchises] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 5,
    totalPages: 1,
  });
  const [filter, setFilter] = useState({ team: "", role: "" });
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [openModal, setOpenModal] = useState(false);

  // Bid modal state
  const [bidModal, setBidModal] = useState(false);
  const [bidMode, setBidMode] = useState("bid"); // "bid" | "edit"
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [selectedTeam, setSelectedTeam] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 2000);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    fetchMetaData();
    fetchFranchises();
  }, []);

  useEffect(() => {
    fetchPlayersData();
  }, [
    pagination.page,
    pagination.limit,
    filter.role,
    filter.team,
    debouncedQuery,
  ]);

  const fetchPlayersData = async () => {
    try {
      const params = {
        page: pagination.page,
        limit: pagination.limit,
        team: filter.team,
        role: filter.role,
        search: debouncedQuery,
      };
      const response = await api.get(API_URLS.players.list, { params });
      setPlayers(response.data.player);
      setPagination((prev) => ({ ...prev, ...response.data.pagination }));
    } catch (error) {
      setError(error?.response?.data?.message);
    }
  };

  const fetchMetaData = async () => {
    try {
      const response = await api.get(API_URLS.players.meta);
      setMetaData(response.data);
    } catch (error) {
      setError(error?.response?.data?.message);
    }
  };

  const fetchFranchises = async () => {
    try {
      const response = await api.get(API_URLS.franchises.list, {
        params: { page: 1, limit: 100 },
      });
      setFranchises(response.data.franchises || response.data.data || []);
    } catch (error) {
      console.error("Failed to load franchises", error);
    }
  };

  const playerFormSubmission = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (editIndex == null) {
        await api.post(API_URLS.players.list, form);
      } else {
        await api.put(API_URLS.players.byId(editIndex), form);
      }
      fetchPlayersData();
      setForm({
        name: "",
        role: "",
        team: "",
        matches: "",
        runs: "",
        wickets: "",
        base_price: "",
      });
      setEditIndex(null);
      setOpenModal(false);
    } catch (error) {
      setError(error?.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (player) => {
    setForm({
      name: player.name,
      role: player.role,
      team: player.team,
      matches: player.matches,
      runs: player.runs,
      wickets: player.wickets,
      base_price: player.base_price,
    });
    setEditIndex(player.id);
    setOpenModal(true);
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(API_URLS.players.byId(id));
      fetchPlayersData();
    } catch (error) {
      console.log(error);
    }
  };

  // Open Bid modal (new purchase)
  const handleBid = (player) => {
    setBidMode("bid");
    setSelectedPlayer(player);
    setSelectedTeam(null);
    setBidModal(true);
  };

  // Open Bid modal (edit existing purchase)
  const handleEditBid = (player) => {
    setBidMode("edit");
    setSelectedPlayer(player);
    setSelectedTeam({
      id: player.player_franchise_team_id,
      franchise_id: player.franchise_id,
      price: player.price,
    });
    setBidModal(true);
  };

  // Toggle lock on team record
  const handleToggleLock = async (player) => {
    try {
      await api.patch(API_URLS.franchiseTeams.byId(player.player_franchise_team_id), {
        price_locked: !player.price_locked,
      });
      fetchPlayersData();
    } catch (error) {
      setError(error?.response?.data?.message);
    }
  };

  return (
    <div className="container">
      {openModal && (
        <AddEditModal
          form={form}
          setForm={setForm}
          metaData={metaData}
          playerFormSubmission={playerFormSubmission}
          openModal={openModal}
          setOpenModal={setOpenModal}
          error={error}
          setError={setError}
          editIndex={editIndex}
          loading={loading}
        />
      )}

      {bidModal && (
        <BidModal
          mode={bidMode}
          player={selectedPlayer}
          teamRecord={selectedTeam}
          franchises={franchises}
          onClose={() => setBidModal(false)}
          onSuccess={fetchPlayersData}
        />
      )}

      <Filters
        query={query}
        setQuery={setQuery}
        filter={filter}
        setFilter={setFilter}
        metaData={metaData}
        setOpenModal={setOpenModal}
      />

      <div className="card" style={{ marginTop: "20px" }}>
        <table>
          <thead>
            <tr>
              <th>S.No.</th>
              <th>Name</th>
              <th>Role</th>
              <th>Team</th>
              <th>Matches</th>
              <th>Runs</th>
              <th>Wickets</th>
              <th>Base Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {players?.map((p, index) => (
              <tr key={p.id}>
                <td>{(pagination.page - 1) * pagination.limit + index + 1}</td>
                <td>{p.name}</td>
                <td>{p.role}</td>
                <td>{p.team}</td>
                <td>{p.matches}</td>
                <td>{p.runs}</td>
                <td>{p.wickets}</td>
                <td>{p.base_price}</td>
                <td>
                  <button
                    style={{ backgroundColor: "orange", marginRight: "5px" }}
                    onClick={() => handleEdit(p)}
                  >
                    Edit
                  </button>
                  <button
                    style={{ backgroundColor: "red", marginRight: "5px" }}
                    onClick={() => handleDelete(p.id)}
                  >
                    Delete
                  </button>

                  {p.player_franchise_team_id ? (
                    <>
                      <button
                        style={{ backgroundColor: "green", marginRight: "5px" }}
                        disabled={p.price_locked? true: false}
                        onClick={() => handleEditBid(p)}
                      >
                        Edit Bid
                      </button>
                      <button
                        title={p.price_locked ? "Unlock price" : "Lock price"}
                        onClick={() => handleToggleLock(p)}
                        disabled={!p.price_locked && p.price_locked !== false ? false : undefined}
                        style={{
                          backgroundColor: p.price_locked ? "#555" : "#0a84ff",
                          color: "#fff",
                          marginRight: "5px",
                        }}
                      >
                        {p.price_locked ? "🔒" : "🔓"}
                      </button>
                    </>
                  ) : (
                    <button
                      style={{ backgroundColor: "green" }}
                      onClick={() => handleBid(p)}
                    >
                      Bid
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <Pagination pagination={pagination} setPagination={setPagination} />
      </div>
    </div>
  );
};

export default Dashboard;