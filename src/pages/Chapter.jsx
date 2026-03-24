import React, { useState, useEffect } from 'react'
import { useNavigate, useParams, useLocation } from 'react-router-dom'
import { SUBJECTS } from '../data/chapters'
import AddDoubtModal from '../components/AddDoubtModal'
import DoubtCard from '../components/DoubtCard'

export default function Chapter({ doubts, addDoubt, updateDoubt, deleteDoubt }) {
  const { subject, chapter } = useParams()
  const chapterDecoded = decodeURIComponent(chapter)
  const navigate = useNavigate()
  const location = useLocation()

  const [filter, setFilter] = useState('all')
  const [showModal, setShowModal] = useState(false)
  const [selectedDoubt, setSelectedDoubt] = useState(null)

  const s = SUBJECTS[subject]

  // Support navigating directly to a doubt (from search)
  useEffect(() => {
    if (location.state?.openDoubt) {
      const d = doubts.find(x => x.id === location.state.openDoubt)
      if (d) setSelectedDoubt(d)
    }
  }, [location.state, doubts])

  const chapterDoubts = doubts.filter(d => d.subject === subject && d.chapter === chapterDecoded)

  const filtered = filter === 'all'
    ? chapterDoubts
    : chapterDoubts.filter(d => d.status === filter || d.difficulty === filter)

  const handleMarkSolved = async () => {
    await updateDoubt(selectedDoubt.id, { status: 'solved' })
    setSelectedDoubt(prev => ({ ...prev, status: 'solved' }))
  }

  const handleDelete = async () => {
    if (!confirm('Delete this doubt?')) return
    await deleteDoubt(selectedDoubt.id)
    setSelectedDoubt(null)
  }

  const date = selectedDoubt?.createdAt?.toDate?.()
    ? selectedDoubt.createdAt.toDate().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
    : 'Just now'

  // ── Detail view ──
  if (selectedDoubt) {
    return (
      <>
        <div className="header">
          <div className="header-logo">JEE</div>
          <div style={{ flex: 1 }}>
            <div className="header-title">{chapterDecoded}</div>
            <div className="header-sub">{subject}</div>
          </div>
          <button className="btn btn-ghost" onClick={() => setSelectedDoubt(null)}>← Back</button>
        </div>

        <div className="content">
          {selectedDoubt.imageUrl && (
            <img src={selectedDoubt.imageUrl} style={{ width: '100%', borderRadius: 12, marginBottom: 10, display: 'block' }} alt="doubt" />
          )}
          <div className="detail-card">
            <div className="detail-section">
              <div className="detail-label">Question</div>
              <div className="detail-text">{selectedDoubt.question || '(no description)'}</div>
            </div>

            {selectedDoubt.solution && (
              <div className="detail-section">
                <div className="detail-label">Solution / Notes</div>
                <div className="detail-text">{selectedDoubt.solution}</div>
              </div>
            )}

            <div className="detail-section">
              <div className="doubt-meta">
                <span className={`tag tag-${selectedDoubt.status}`}>{selectedDoubt.status}</span>
                <span className={`tag tag-${selectedDoubt.difficulty}`}>{selectedDoubt.difficulty}</span>
              </div>
              <div className="doubt-date" style={{ marginTop: 8 }}>Added {date}</div>
            </div>

            <div className="detail-section">
              {selectedDoubt.status === 'unsolved' && (
                <button className="btn btn-success" style={{ marginRight: 8 }} onClick={handleMarkSolved}>
                  Mark Solved
                </button>
              )}
              <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
            </div>
          </div>
        </div>
      </>
    )
  }

  // ── List view ──
  return (
    <>
      <div className="header">
        <div className="header-logo">JEE</div>
        <div style={{ flex: 1 }}>
          <div className="header-title">{chapterDecoded}</div>
          <div className="header-sub">{subject} · {chapterDoubts.length} doubt{chapterDoubts.length !== 1 ? 's' : ''}</div>
        </div>
        <button className="btn btn-ghost" onClick={() => navigate(`/subject/${subject}`)}>← Back</button>
      </div>

      <div className="filter-row">
        {['all', 'unsolved', 'solved', 'easy', 'medium', 'hard'].map(f => (
          <button key={f} className={`chip ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <div className="content">
        {filtered.length === 0 ? (
          <div className="empty">
            <div className="empty-icon">🤔</div>
            <div className="empty-text">
              {chapterDoubts.length === 0
                ? 'No doubts yet.\nTap + Add Doubt to start!'
                : 'No doubts match this filter.'}
            </div>
          </div>
        ) : (
          filtered.map(d => (
            <DoubtCard key={d.id} doubt={d} onClick={() => setSelectedDoubt(d)} />
          ))
        )}
      </div>

      <button className="fab" onClick={() => setShowModal(true)}>+ Add Doubt</button>

      {showModal && (
        <AddDoubtModal
          onClose={() => setShowModal(false)}
          onSave={addDoubt}
          initialSubject={subject}
          initialChapter={chapterDecoded}
        />
      )}
    </>
  )
}
