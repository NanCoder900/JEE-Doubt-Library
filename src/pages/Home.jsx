import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { SUBJECTS } from '../data/chapters'
import AddDoubtModal from '../components/AddDoubtModal'
import DoubtCard from '../components/DoubtCard'

export default function Home({ doubts, addDoubt, getSubjectCount, user, logout }) {
  const navigate = useNavigate()
  const [showModal, setShowModal] = useState(false)
  const [search, setSearch] = useState('')

  const total = doubts.length
  const solved = doubts.filter(d => d.status === 'solved').length
  const unsolved = doubts.filter(d => d.status === 'unsolved').length

  const searchResults = search.trim()
    ? doubts.filter(d =>
      (d.question || '').toLowerCase().includes(search.toLowerCase()) ||
      (d.solution || '').toLowerCase().includes(search.toLowerCase()) ||
      d.chapter.toLowerCase().includes(search.toLowerCase())
    )
    : []

  const countChapter = (sub, ch) => doubts.filter(d => d.subject === sub && d.chapter === ch).length

  return (
    <>
      <div className="header">
        <div className="header-logo">JEE</div>
        <div style={{ flex: 1 }}>
          <div className="header-title">Doubt Library</div>
          <div className="header-sub">All subjects</div>
        </div>

        <span className="display-name">{user?.displayName.split(" ")[0]}</span>
        {user?.photoURL && (
          <img src={user.photoURL} className="avatar" title={user?.displayName} />
        )}
      </div>

      <div className="search-wrap">
        <input className="search-input" placeholder="Search all doubts..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="stats-bar">
        <div className="stat"><div className="stat-num">{total}</div><div className="stat-label">Total</div></div>
        <div className="stat"><div className="stat-num" style={{ color: 'var(--green)' }}>{solved}</div><div className="stat-label">Solved</div></div>
        <div className="stat"><div className="stat-num" style={{ color: 'var(--red)' }}>{unsolved}</div><div className="stat-label">Unsolved</div></div>
      </div>

      <div className="content">
        {search.trim() ? (
          <>
            <div className="sec-hd">Search results ({searchResults.length})</div>
            {searchResults.length === 0
              ? <div className="empty"><div className="empty-icon">🔍</div><div className="empty-text">No doubts match your search.</div></div>
              : searchResults.map(d => (
                <div key={d.id}>
                  <div style={{ fontSize: 11, color: 'var(--text2)', marginBottom: 4 }}>{d.subject} › {d.chapter}</div>
                  <DoubtCard doubt={d} onClick={() => navigate(`/chapter/${d.subject}/${encodeURIComponent(d.chapter)}`, { state: { openDoubt: d.id } })} />
                </div>
              ))
            }
          </>
        ) : (
          Object.keys(SUBJECTS).map(sub => {
            const s = SUBJECTS[sub]
            const cnt = getSubjectCount(sub)
            return (
              <div key={sub} className="card" style={{ marginBottom: 10 }}>
                <div className="subject-header" onClick={() => navigate(`/subject/${sub}`)}>
                  <div className="subject-icon" style={{ background: s.color + '22' }}>{s.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div className="subject-name">{sub}</div>
                    <div className="subject-count">{s.chapters.length} chapters · {cnt} doubt{cnt !== 1 ? 's' : ''}</div>
                  </div>
                  <span style={{ color: 'var(--text3)' }}>›</span>
                </div>
                <div style={{ borderTop: '1px solid var(--border)' }}>
                  {s.chapters.slice(0, 5).map(ch => {
                    const n = countChapter(sub, ch)
                    return (
                      <div key={ch} onClick={() => navigate(`/chapter/${sub}/${encodeURIComponent(ch)}`)}
                        style={{ display: 'flex', alignItems: 'center', padding: '10px 16px', cursor: 'pointer', gap: 10, borderBottom: '1px solid var(--border)', transition: 'background .1s' }}
                        onMouseEnter={e => e.currentTarget.style.background = 'var(--bg3)'}
                        onMouseLeave={e => e.currentTarget.style.background = ''}
                      >
                        <div style={{ width: 6, height: 6, borderRadius: '50%', background: n > 0 ? s.color : 'var(--text3)', flexShrink: 0 }} />
                        <span style={{ flex: 1, fontSize: 13, color: 'var(--text2)' }}>{ch}</span>
                        <span className={`ch-badge ${n > 0 ? 'has' : ''}`}>{n}</span>
                      </div>
                    )
                  })}
                  {s.chapters.length > 5 && (
                    <div onClick={() => navigate(`/subject/${sub}`)}
                      style={{ display: 'flex', alignItems: 'center', padding: '10px 16px', cursor: 'pointer', gap: 10, color: 'var(--text3)', fontSize: 13 }}>
                      <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--text3)' }} />
                      +{s.chapters.length - 5} more chapters ›
                    </div>
                  )}
                </div>
              </div>
            )
          })
        )}
      </div>

      <button className="fab" onClick={() => setShowModal(true)}>+ Add Doubt</button>

      {showModal && <AddDoubtModal onClose={() => setShowModal(false)} onSave={addDoubt} />}
    </>
  )
}
