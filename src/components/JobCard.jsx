import React from 'react'

export default function JobCard({ job, onEdit, onDelete }){
  return (
    <div className="card">
      <h3>{job.title}</h3>
      <div className="small">{job.company} — {job.location} — {job.job_type}</div>
      <div className="small">Posted: {new Date(job.posting_date).toLocaleDateString()}</div>

      <div style={{marginTop:8}}>
        {(job.tags || []).slice(0,6).map(t => <span key={t} className="tag">{t}</span>)}
      </div>

      <div style={{marginTop:12, display:'flex', gap:8}}>
        <button className="button" onClick={() => onEdit(job)}>Edit</button>
        <button className="button" style={{background:'#ef4444'}} onClick={() => onDelete(job)}>Delete</button>
      </div>
    </div>
  )
}
