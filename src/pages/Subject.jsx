import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { SUBJECTS } from '../data/chapters'
import AddDoubtModal from '../components/AddDoubtModal'

export default function Subject({ doubts, addDoubt }) {
  const { subject } = useParams()
  const navigate = useNavigate()
  const [showModal, setShowModal] = useState(false)
  const s = SUBJECTS[subject]

  if (!s) return <div className="empty"><div className="empty-text">Subject not found.</div></div>

  const countChapter = (ch) => doubts.filter(d => d.subject === subject && d.chapter === ch).length

  return (
    <>
      <div className="header">
        <div className="header-logo">JEE</div>
        <div style={{ flex: 1 }}>
          <div className="header-title">{subject}</div>
          <div className="header-sub">{s.chapters.length} chapters</div>
        </div>
        <button className="btn btn-ghost" onClick={() => navigate('/')}>← Back</button>
      </div>

      <div className="content">
        {s.chapters.map(ch => {
          const n = countChapter(ch)
          return (
            <div key={ch} className="ch-item" onClick={() => navigate(`/chapter/${subject}/${encodeURIComponent(ch)}`)}>
              <div style={{ width: 36, height: 36, borderRadius: 8, background: s.color + '22', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0 }}>{s.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 500 }}>{ch}</div>
                <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 2 }}>{n} doubt{n !== 1 ? 's' : ''}</div>
              </div>
              <span style={{ color: 'var(--text3)' }}>›</span>
            </div>
          )
        })}
      </div>

      <button className="fab" onClick={() => setShowModal(true)}>+ Add Doubt</button>

      {showModal && <AddDoubtModal onClose={() => setShowModal(false)} onSave={addDoubt} initialSubject={subject} />}
    </>
  )
}
