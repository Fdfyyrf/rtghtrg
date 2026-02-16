import React from 'react'
import Head from 'next/head'

export default function Home() {
  return (
    <div>
      <Head>
        <title>Marketplace - Home</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <header style={{padding:12, borderBottom:'1px solid #eee'}}>
        <h1>Marketplace (mobile-first)</h1>
      </header>
      <main style={{padding:12}}>
        <section>
          <h2>Trust strip</h2>
          <ul>
            <li>Genuine</li>
            <li>Easy returns</li>
            <li>Fast delivery</li>
            <li>Multiple payments</li>
          </ul>
        </section>
        <section>
          <h2>Sample products</h2>
          <p>Catalog and auth services available in /services</p>
        </section>
      </main>
    </div>
  )
}
