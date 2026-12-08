import React from 'react'
import s from './style.module.css'

export default function Contact() {
  return <footer className={'container '+s.footer}><h2>Contact</h2><div className={s.grid}>
    <section><p>Phone</p><a href="tel:+74993506604">+7 (499) 350-66-04</a></section>
    <section><p>Working hours</p><strong>24 hours a day</strong></section>
    <section><p>Address</p><strong>Dubininskaya Ulitsa, 96, Moscow</strong></section>
    <section><p>Location</p><a href="https://www.openstreetmap.org/search?query=Dubininskaya%2096%20Moscow">Open map</a></section>
  </div></footer>
}
