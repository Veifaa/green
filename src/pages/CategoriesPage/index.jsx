import React from 'react'
import { useSelector } from 'react-redux'
import CategoryList from '../../components/CategoryList'
import CatalogStatus from '../../components/CatalogStatus'
import s from './style.module.css'

export default function CategoriesPage() {
  const {status,categories}=useSelector(state=>state.catalog)
  return <section className={'container '+s.page}><h1>Categories</h1>{status==='ready'?<CategoryList items={categories}/>:<CatalogStatus status={status}/>}</section>
}
