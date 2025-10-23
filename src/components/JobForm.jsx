import React, { useState, useEffect } from 'react'

export default function JobForm({ initial, onCancel, onSave }){
  const [form, setForm] = useState({ title:'', company:'', location:'', job_type:'Full-time', tags:'' })
  const [errors, setErrors] = useState({})

  useEffect(()=>{
    if(initial){
      setForm({
        title: initial.title || '',
        company: initial.company || '',
        location: initial.location || '',
        job_type: initial.job_type || 'Full-time',
        tags: (initial.tags || []).join(', ')
      })
    } else {
      setForm({ title:'', company:'', location:'', job_type:'Full-time', tags:'' })
    }
  }, [initial])

  function validate(){
    const e = {}
    if(!form.title.trim()) e.title = 'Required'
    if(!form.company.trim()) e.company = 'Required'
    if(!form.location.trim()) e.location = 'Required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  async function submit(e){
    e.preventDefault()
    if(!validate()) return
    const payload = {
      title: form.title,
      company: form.company,
      location: form.location,
      job_type: form.job_type,
      tags: form.tags.split(',').map(t => t.trim()).filter(Boolean)
    }
    await onSave(payload)
  }

  return (
    <form className="card" onSubmit={submit} style={{marginBottom:12}}>
      <div className="form-row">
        <div>
          <label>Title</label>
          <input value={form.title} onChange={e => setForm({...form, title: e.target.value})} />
          {errors.title && <div style={{color:'red'}}>{errors.title}</div>}
        </div>
        <div>
          <label>Company</label>
          <input value={form.company} onChange={e => setForm({...form, company: e.target.value})} />
          {errors.company && <div style={{color:'red'}}>{errors.company}</div>}
        </div>
      </div>

      <div className="form-row">
        <div>
          <label>Location</label>
          <input value={form.location} onChange={e => setForm({...form, location: e.target.value})} />
          {errors.location && <div style={{color:'red'}}>{errors.location}</div>}
        </div>
        <div style={{flex:'200px'}}>
          <label>Job Type</label>
          <select value={form.job_type} onChange={e => setForm({...form, job_type: e.target.value})}>
            <option>Full-time</option>
            <option>Part-time</option>
            <option>Contract</option>
            <option>Internship</option>
            <option>Remote</option>
          </select>
        </div>
      </div>

      <div>
        <label>Tags (comma separated)</label>
        <input value={form.tags} onChange={e => setForm({...form, tags: e.target.value})} />
      </div>

      <div style={{marginTop:12, display:'flex', gap:8}}>
        <button className="button" type="submit">Save</button>
        <button type="button" className="button" style={{background:'#6b7280'}} onClick={onCancel}>Cancel</button>
      </div>
    </form>
  )
}
