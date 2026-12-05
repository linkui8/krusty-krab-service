import React from 'react'
import Spline from '@splinetool/react-spline'
import './hero.css'

export default function Hero() {
    return (
        <section className='hero'>
            <Spline scene='/scene.splinecode'/>
        </section>
    )
}