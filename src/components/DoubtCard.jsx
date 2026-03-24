import React from 'react'

export default function DoubtCard({ doubt, onClick }) {
  const date = doubt.createdAt?.toDate?.()
    ? doubt.createdAt.toDate().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    : 'Just now'

  return (
    <div className="card" style={{ marginBottom: 10 }} onClick={onClick}>
      {doubt.imageUrl && <img className="doubt-img" src={doubt.imageUrl} alt="doubt" />}
      <div className="doubt-body">
        <div className="doubt-q">{doubt.question || '(no description)'}</div>
        <div className="doubt-meta">
          <span className={`tag tag-${doubt.status}`}>{doubt.status}</span>
          <span className={`tag tag-${doubt.difficulty}`}>{doubt.difficulty}</span>
        </div>
        <div className="doubt-date">{date}</div>
      </div>
    </div>
  )
}
