import { useState, useEffect } from 'react'
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from '../firebase/config'

/**
 * All Firestore operations for doubts.
 * Collection: users/{uid}/doubts
 * Each doubt: { subject, chapter, question, solution, imageUrl, status, difficulty, createdAt }
 */
export function useDoubts(user) {
  const [doubts, setDoubts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) { setDoubts([]); setLoading(false); return }

    const q = query(
      collection(db, 'users', user.uid, 'doubts'),
      orderBy('createdAt', 'desc')
    )

    const unsub = onSnapshot(q, (snap) => {
      setDoubts(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
      setLoading(false)
    })

    return unsub
  }, [user])

  const addDoubt = async (data) => {
    await addDoc(collection(db, 'users', user.uid, 'doubts'), {
      ...data,
      createdAt: serverTimestamp(),
    })
  }

  const updateDoubt = async (id, data) => {
    await updateDoc(doc(db, 'users', user.uid, 'doubts', id), data)
  }

  const deleteDoubt = async (id) => {
    await deleteDoc(doc(db, 'users', user.uid, 'doubts', id))
  }

  // Helper: get doubts for a specific chapter
  const getChapterDoubts = (subject, chapter) =>
    doubts.filter((d) => d.subject === subject && d.chapter === chapter)

  // Helper: get count for a subject
  const getSubjectCount = (subject) =>
    doubts.filter((d) => d.subject === subject).length

  return { doubts, loading, addDoubt, updateDoubt, deleteDoubt, getChapterDoubts, getSubjectCount }
}
