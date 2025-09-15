import { useEffect, useState } from 'react'
import { db } from '../firebase'
import { collection, getDocs } from 'firebase/firestore'

function Documentos() {
  const [docs, setDocs] = useState([])

  useEffect(() => {
    const fetchDocs = async () => {
      const querySnapshot = await getDocs(collection(db, "documentos"))
      setDocs(querySnapshot.docs.map(doc => doc.data()))
    }
    fetchDocs()
  }, [])

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Documentos de Gestión</h1>
      <ul className="list-disc pl-6">
        {docs.map((d, i) => (
          <li key={i}>{d.titulo} – {d.fecha}</li>
        ))}
      </ul>
    </div>
  )
}

export default Documentos