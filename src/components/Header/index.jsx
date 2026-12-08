import React from 'react'
import { NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import s from './style.module.css'

export default function Header() {
  const count = useSelector(state => state.cart.reduce((n, row) => n + row.qty, 0))
  return <header className={s.header}><div className={'container '+s.row}>
    <NavLink className={s.brand} to="/">Green Plot</NavLink>
    <nav aria-label="Main navigation"><NavLink to="/">Main page</NavLink><NavLink to="/categories">Categories</NavLink><NavLink to="/products">All products</NavLink><NavLink to="/sales">All sales</NavLink></nav>
    <NavLink className={s.cart} to="/cart">Cart ({count})</NavLink>
  </div></header>
}
