import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { price, isSale } from '../../api'
import ProductCard from '../../components/ProductCard'
import CatalogStatus from '../../components/CatalogStatus'
import s from './style.module.css'

export default function CatalogPage({categoryMode=false,saleMode=false}) {
  const {id}=useParams()
  const {status,products,categories}=useSelector(state=>state.catalog)
  const [min,setMin]=useState('')
  const [max,setMax]=useState('')
  const [discount,setDiscount]=useState(false)
  const [sort,setSort]=useState('default')
  const category=categories.find(c=>c.id===Number(id))
  const invalidRange=min!==''&&max!==''&&Number(min)>Number(max)
  const rows=products.filter(p=>
    (!categoryMode||p.categoryId===Number(id)) &&
    (!(discount||saleMode)||isSale(p)) &&
    (min===''||price(p)>=Number(min)) &&
    (max===''||price(p)<=Number(max))
  )
  if(sort==='asc') rows.sort((a,b)=>price(a)-price(b))
  if(sort==='desc') rows.sort((a,b)=>price(b)-price(a))
  if(sort==='name') rows.sort((a,b)=>a.title.localeCompare(b.title))
  return <section className={'container '+s.page}>
    {categoryMode&&<Link className={s.back} to="/categories">All categories</Link>}
    <h1>{categoryMode?category?.title||'Category':saleMode?'Discounted items':'All products'}</h1>
    {status!=='ready'?<CatalogStatus status={status}/>:categoryMode&&!category?<p>Category not found.</p>:<>
      <div className={s.filters}><label>Price from<input type="number" min="0" value={min} onChange={e=>setMin(e.target.value)}/></label>
      <label>Price to<input type="number" min="0" value={max} onChange={e=>setMax(e.target.value)}/></label>
      {!saleMode&&<label className={s.check}><input type="checkbox" checked={discount} onChange={e=>setDiscount(e.target.checked)}/> Discounted only</label>}
      <label>Sort by<select value={sort} onChange={e=>setSort(e.target.value)}><option value="default">Default</option><option value="asc">Lowest price</option><option value="desc">Highest price</option><option value="name">Name</option></select></label></div>
      {invalidRange?<p role="status">Maximum price must be at least the minimum.</p>:rows.length?<div className={s.grid}>{rows.map(item=><ProductCard key={item.id} item={item}/>)}</div>:<p role="status">No items match these filters.</p>}
    </>}
  </section>
}
