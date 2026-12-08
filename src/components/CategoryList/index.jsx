import React from 'react'
import { Link } from 'react-router-dom'
import { picture } from '../../api'
import s from './style.module.css'

export default function CategoryList({items}) {
  return <div className={s.grid}>{items.map(category => <Link key={category.id} to={'/categories/'+category.id}>
    <img src={picture(category.image)} alt="" loading="lazy"/><strong>{category.title}</strong>
  </Link>)}</div>
}
