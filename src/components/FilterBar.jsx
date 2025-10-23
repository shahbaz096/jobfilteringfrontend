import React from 'react'

export default function FilterBar({ filters, setFilters, onApply, onReset }){
  return (
    <div style={{display:'flex', gap:8, alignItems:'center', marginBottom:12, flexWrap:'wrap'}}>
      <input placeholder="Search title or company" value={filters.q||''} onChange={e => setFilters({...filters, q: e.target.value})} />
      <select value={filters.job_type||''} onChange={e => setFilters({...filters, job_type: e.target.value})}>
        <option value="">All</option>
        <option>Full-time</option>
        <option>Part-time</option>
        <option>Contract</option>
        <option>Internship</option>
        <option>Remote</option>
      </select>
      <input placeholder="Location" value={filters.location||''} onChange={e => setFilters({...filters, location: e.target.value})} />
      <input placeholder="Tag" value={filters.tag||''} onChange={e => setFilters({...filters, tag: e.target.value})} />
      <select value={filters.sort||'posting_date_desc'} onChange={e => setFilters({...filters, sort: e.target.value})}>
        <option value="posting_date_desc">Newest</option>
        <option value="posting_date_asc">Oldest</option>
      </select>
      <button className="button" onClick={onApply}>Apply</button>
      <button className="button" style={{background:'#6b7280'}} onClick={onReset}>Reset</button>
    </div>
  )
}
