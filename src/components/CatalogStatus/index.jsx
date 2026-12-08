import React from 'react'
import { useDispatch } from 'react-redux'
import { loadCatalog } from '../../store'
import s from './style.module.css'
export default function CatalogStatus({status}) {
  const dispatch = useDispatch()
  return <div className={s.status} role="status">{status==='error'?<><p>Catalog is unavailable. Check that the API is running.</p><button className="action" onClick={()=>dispatch(loadCatalog())}>Retry</button></>:<p>Loading catalog…</p>}</div>
}
