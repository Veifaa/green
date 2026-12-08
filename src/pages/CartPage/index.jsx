import React, { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch,useSelector } from 'react-redux'
import { adjust,clear,remove } from '../../store'
import { picture,price } from '../../api'
import RequestForm from '../../components/RequestForm'
import CatalogStatus from '../../components/CatalogStatus'
import s from './style.module.css'

export default function CartPage() {
  const {products,status}=useSelector(state=>state.catalog)
  const cart=useSelector(state=>state.cart)
  const dispatch=useDispatch()
  const dialog=useRef(null)
  const [complete,setComplete]=useState(false)
  const rows=cart.map(row=>({...row,product:products.find(p=>p.id===row.id)})).filter(row=>row.product)
  const total=rows.reduce((sum,row)=>sum+price(row.product)*row.qty,0)
  function finish() { dispatch(clear()); setComplete(true); dialog.current.showModal() }
  return <section className={'container '+s.page}><h1>Shopping cart</h1>
    {status!=='ready'&&cart.length>0?<CatalogStatus status={status}/>:rows.length===0?
      <div><p>{complete?'Your order was sent successfully.':'Your cart is empty.'}</p><Link className="action" to="/products">Continue shopping</Link></div>:
      <div className={s.layout}><div>{rows.map(({id,qty,product})=><article key={id} className={s.line}>
        <Link to={'/products/'+id}><img src={picture(product.image)} alt={product.title}/></Link>
        <div><Link to={'/products/'+id}>{product.title}</Link><p><strong>${(price(product)*qty).toFixed(2)}</strong></p><div className={s.controls}>
          <button type="button" aria-label={'Decrease '+product.title} disabled={qty<=1} onClick={()=>dispatch(adjust({id,delta:-1}))}>−</button><span>{qty}</span>
          <button type="button" aria-label={'Increase '+product.title} disabled={qty>=99} onClick={()=>dispatch(adjust({id,delta:1}))}>+</button>
          <button type="button" onClick={()=>dispatch(remove(id))}>Remove</button>
        </div></div></article>)}</div>
        <aside className={s.summary}><h2>Order details</h2><p>{rows.reduce((sum,row)=>sum+row.qty,0)} items</p><p>Total <strong>${total.toFixed(2)}</strong></p>
          <RequestForm checkout items={rows.map(({id,qty})=>({id,quantity:qty}))} onSuccess={finish}/></aside>
      </div>}
    <dialog ref={dialog} className={s.dialog} aria-labelledby="order-success"><h2 id="order-success">Congratulations!</h2><p>Your order was sent successfully.</p><form method="dialog"><button className="action">Close</button></form></dialog>
  </section>
}
