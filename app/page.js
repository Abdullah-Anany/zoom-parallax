"use client";

import React, { useEffect } from 'react'
import styles from './page.module.scss'
import ZoomParallex from './components/ZoomParallex'
import Lenis from 'lenis';


export default function Home() {

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smooth: true,

    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  }, [])


  return (
    <main className={styles.main}>
      <div className={styles.spacer}><h1>SCROLL DOWN</h1></div>
      <ZoomParallex />
      <div className={styles.spacer}><h2>Zoom Parallax</h2></div>
    </main>
  )
}
