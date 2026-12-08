import React from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { isSale, picture } from '../../api'
import CategoryList from '../../components/CategoryList'
import ProductCard from '../../components/ProductCard'
import RequestForm from '../../components/RequestForm'
import CatalogStatus from '../../components/CatalogStatus'
import s from './style.module.css'

export default function HomePage() {
  const {categories,products,status}=useSelector(state=>state.catalog)
  const cover=categories[0]?.image
  return <>
    <section className={s.hero}>
      {cover && <img src={picture(cover)} alt=""/>}
      <div className="container"><h1>Garden products<br/>at better prices</h1><Link className="action" to="/sales">Explore offers</Link></div>
    </section>
    <div className={'container '+s.sections}>
      <section><div className={s.heading}><h2>Categories</h2><Link to="/categories">All categories</Link></div>
        {status==='ready'?<CategoryList items={categories.slice(0,4)}/>:<CatalogStatus status={status}/>}
      </section>
      <section className={s.coupon}><h2>5% off your first order</h2><RequestForm/></section>
      <section><div className={s.heading}><h2>Sale</h2><Link to="/sales">All sales</Link></div>
        {status==='ready'?<div className={s.grid}>{products.filter(isSale).slice(0,4).map(item=><ProductCard key={item.id} item={item}/>)}</div>:<CatalogStatus status={status}/>}
      </section>
    </div>
  </>
}
