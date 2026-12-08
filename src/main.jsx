import React from 'react'
import { createRoot } from 'react-dom/client'
import { Provider, useDispatch } from 'react-redux'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { useEffect } from 'react'
import { store, loadCatalog } from './store'
import Header from './components/Header'
import Contact from './components/Contact'
import HomePage from './pages/HomePage'
import CatalogPage from './pages/CatalogPage'
import CategoriesPage from './pages/CategoriesPage'
import ProductPage from './pages/ProductPage'
import CartPage from './pages/CartPage'
import './index.css'

function App() {
  const dispatch = useDispatch()
  useEffect(() => { dispatch(loadCatalog()) }, [dispatch])
  return <><Header/><main><Routes>
    <Route path="/" element={<HomePage/>}/>
    <Route path="/categories" element={<CategoriesPage/>}/>
    <Route path="/categories/:id" element={<CatalogPage categoryMode/>}/>
    <Route path="/products" element={<CatalogPage/>}/>
    <Route path="/sales" element={<CatalogPage saleMode/>}/>
    <Route path="/products/:id" element={<ProductPage/>}/>
    <Route path="/cart" element={<CartPage/>}/>
    <Route path="*" element={<section className="container"><h1>Page not found</h1><Link className="action" to="/">Back to home</Link></section>}/>
  </Routes></main><Contact/></>
}
createRoot(document.getElementById('root')).render(<Provider store={store}><BrowserRouter><App/></BrowserRouter></Provider>)

