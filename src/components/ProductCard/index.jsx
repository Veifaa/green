import React from 'react'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { add } from '../../store'
import { picture, price, isSale } from '../../api'
import s from './style.module.css'

export default function ProductCard({item}) {
  const dispatch = useDispatch()
  return <article className={s.card}>
    <Link className={s.photo} to={'/products/'+item.id}><img src={picture(item.image)} alt={item.title} loading="lazy"/>{isSale(item) && <span>-{Math.round(100*(1-price(item)/item.price))}%</span>}</Link>
    <div className={s.body}><Link to={'/products/'+item.id}>{item.title}</Link>
    <p><strong>${price(item)}</strong> {isSale(item) && <del>${item.price}</del>}</p>
    <button className="action" onClick={()=>dispatch(add({id:item.id,qty:1}))}>Add to cart</button></div>
  </article>
}
