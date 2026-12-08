import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useDispatch,useSelector } from 'react-redux'
import { add } from '../../store'
import { picture,price,isSale } from '../../api'
import CatalogStatus from '../../components/CatalogStatus'
import s from './style.module.css'

function ProductDetails({item}) {
  const [qty,setQty]=useState(1)
  const [added,setAdded]=useState(false)
  const dispatch=useDispatch()
  return <article className={s.detail}><img src={picture(item.image)} alt={item.title}/><div>
    <h1>{item.title}</h1><p className={s.price}>${price(item)} {isSale(item)&&<del>${item.price}</del>}</p>
    <div className={s.controls}><label>Quantity<input type="number" min="1" max="99" value={qty} onChange={event=>{setQty(event.target.value);setAdded(false)}}/></label>
    <button className="action" onClick={()=>{dispatch(add({id:item.id,qty:Math.max(1,Math.min(99,Math.trunc(Number(qty))||1))}));setAdded(true)}}>Add to cart</button></div>
    {added&&<p role="status">Added. <Link to="/cart">View cart</Link></p>}
    <h2>Description</h2><p>{item.description}</p></div></article>
}
export default function ProductPage() {
  const {id}=useParams()
  const {products,status}=useSelector(state=>state.catalog)
  const item=products.find(product=>product.id===Number(id))
  return <section className={'container '+s.page}><Link className={s.back} to="/products">All products</Link>
    {status!=='ready'?<CatalogStatus status={status}/>:item?<ProductDetails key={item.id} item={item}/>:<h1>Product not found</h1>}
  </section>
}
