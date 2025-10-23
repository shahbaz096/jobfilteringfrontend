import React, { useEffect, useState } from "react";
import axios from "axios";
import JobCard from "./components/JobCard";
import JobForm from "./components/JobForm";
import FilterBar from "./components/FilterBar";
import "./App.css";

const API_BASE = import.meta.env.VITE_API_BASE || "http://127.0.0.1:5000";
const api = axios.create({ baseURL: API_BASE });

export default function App() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [filters, setFilters] = useState({
    q: "",
    job_type: "",
    location: "",
    tag: "",
    sort: "posting_date_desc",
  });

  async function load(params = filters) {
    setLoading(true);
    try {
      const res = await api.get("/jobs", { params });
      setJobs(res.data || []);
    } catch (err) {
      console.error("Failed to load jobs:", err);
      alert("Failed to load jobs — see console for details.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // initial load

  async function handleCreate(payload) {
    try {
      await api.post("/jobs", payload);
      await load();
      setShowForm(false);
    } catch (err) {
      console.error("Create failed:", err);
      alert("Create failed — check console/network tab.");
    }
  }

  async function handleUpdate(id, payload) {
    try {
      await api.put(`/jobs/${id}`, payload);
      await load();
      setEditing(null);
      setShowForm(false);
    } catch (err) {
      console.error("Update failed:", err);
      alert("Update failed — check console/network tab.");
    }
  }

  async function handleDelete(job) {
    if (!window.confirm("Delete this job?")) return;
    try {
      await api.delete(`/jobs/${job.id}`);
      setJobs((prev) => prev.filter((j) => j.id !== job.id));
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Delete failed — check console/network tab.");
    }
  }

  return (
    <div className="container">
      <div className="header">
        <h1>Job Listings</h1>
        <div>
          <button
            className="button"
            onClick={() => {
              setEditing(null);
              setShowForm((s) => !s);
            }}
          >
            {showForm ? "Close" : "Add Job"}
          </button>
        </div>
      </div>

      <FilterBar
        filters={filters}
        setFilters={setFilters}
        onApply={() => load(filters)}
        onReset={() => {
          const reset = { q: "", job_type: "", location: "", tag: "", sort: "posting_date_desc" };
          setFilters(reset);
          load(reset);
        }}
      />

      {showForm && (
        <JobForm
          initial={editing}
          onCancel={() => {
            setShowForm(false);
            setEditing(null);
          }}
          onSave={async (payload) => {
            if (editing) await handleUpdate(editing.id, payload);
            else await handleCreate(payload);
          }}
        />
      )}

      {loading ? (
        <div>Loading...</div>
      ) : (
        <div className="grid">
          {jobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              onEdit={(j) => {
                setEditing(j);
                setShowForm(true);
              }}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
