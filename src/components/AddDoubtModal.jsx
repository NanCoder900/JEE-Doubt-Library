import React, { useState, useEffect } from 'react'
import { SUBJECTS } from '../data/chapters'
import { uploadImage } from '../cloudinary/upload'

const DEFAULT = { subject: '', chapter: '', question: '', solution: '', status: 'unsolved', difficulty: 'medium' }

export default function AddDoubtModal({ onClose, onSave, initialSubject, initialChapter }) {
  const [form, setForm] = useState({ ...DEFAULT, subject: initialSubject || '', chapter: initialChapter || '' })
  const [imgFile, setImgFile] = useState(null)
  const [imgPreview, setImgPreview] = useState(null)
  const [uploading, setUploading] = useState(false)

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleImg = (e) => {
    const file = e.target.files[0]
    if (!file) return
    setImgFile(file)
    setImgPreview(URL.createObjectURL(file))
  }

  const handleSave = async () => {
    if (!form.subject || !form.chapter) return alert('Please select subject and chapter.')
    setUploading(true)
    try {
      let imageUrl = null
      if (imgFile) imageUrl = await uploadImage(imgFile)
      await onSave({ ...form, imageUrl })
      onClose()
    } catch (err) {
      alert('Error saving doubt: ' + err.message)
    } finally {
      setUploading(false)
    }
  }

  const chapters = form.subject ? SUBJECTS[form.subject]?.chapters || [] : []

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-title">Add Doubt</div>

        <div className="form-group">
          <label className="form-label">Subject</label>
          <select className="form-input" value={form.subject} onChange={e => set('subject', e.target.value)}>
            <option value="">Select subject...</option>
            {Object.keys(SUBJECTS).map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Chapter</label>
          <select className="form-input" value={form.chapter} onChange={e => set('chapter', e.target.value)} disabled={!form.subject}>
            <option value="">Select chapter...</option>
            {chapters.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Question / Description</label>
          <textarea className="form-input" rows={3} placeholder="Describe your doubt..." value={form.question} onChange={e => set('question', e.target.value)} />
        </div>

        <div className="form-group">
          <label className="form-label">Photo of problem</label>
          <div className="img-drop" onClick={() => document.getElementById('img-input').click()}>
            {imgPreview ? <img src={imgPreview} style={{ width: '100%', borderRadius: 6 }} /> : 'Tap to upload image'}
            <input id="img-input" type="file" accept="image/*" style={{ display: 'none' }} onChange={handleImg} />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Solution notes</label>
          <textarea className="form-input" rows={2} placeholder="Solution or approach..." value={form.solution} onChange={e => set('solution', e.target.value)} />
        </div>

        <div className="form-group">
          <label className="form-label">Status</label>
          <div className="tag-grid">
            {['solved', 'unsolved'].map(s => (
              <button key={s} className={`tag-btn ${form.status === s ? `a-${s}` : ''}`} onClick={() => set('status', s)}>{s.charAt(0).toUpperCase() + s.slice(1)}</button>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Difficulty</label>
          <div className="tag-grid">
            {['easy', 'medium', 'hard'].map(d => (
              <button key={d} className={`tag-btn ${form.difficulty === d ? `a-${d}` : ''}`} onClick={() => set('difficulty', d)}>{d.charAt(0).toUpperCase() + d.slice(1)}</button>
            ))}
          </div>
        </div>

        <div className="btn-row">
          <button className="btn btn-secondary" onClick={onClose} disabled={uploading}>Cancel</button>
          <button className="btn btn-primary" style={{ flex: 1 }} onClick={handleSave} disabled={uploading}>
            {uploading ? 'Saving...' : 'Save Doubt'}
          </button>
        </div>
      </div>
    </div>
  )
}
