import './style.css'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<main>
  <nav><a href="#top">SPACE / MEDIA</a><span>03 · ORIGIN</span></nav>
  <header id="top"><p class="eyebrow">Provenance-first media intake · In development</p><h1>Every artifact<br>has an <em>origin.</em></h1><p class="lede">Origin is a workspace for bringing large media catalogs into a trusted library while preserving original files, source context, processing history, and a clear path back to where each artifact began.</p><a class="cta" href="#flow">Follow an artifact <span>↓</span></a></header>
  <section class="manifest" aria-label="Example artifact manifest"><div><small>ARTIFACT</small><strong>AS11-40-5903</strong></div><div><small>ORIGINAL</small><strong>Preserved</strong></div><div><small>METADATA</small><strong>Validated</strong></div><div><small>LINEAGE</small><strong>Traceable</strong></div></section>
  <section class="flow" id="flow"><p class="eyebrow">A deliberate intake path</p><h2>Preserve first.<br>Transform with proof.</h2><ol><li><span>01</span><div><b>Receive</b><p>Accept files and references in manageable batches.</p></div></li><li><span>02</span><div><b>Preserve</b><p>Keep the source artifact unchanged as the point of record.</p></div></li><li><span>03</span><div><b>Validate</b><p>Check identity, format, metadata, and processing readiness.</p></div></li><li><span>04</span><div><b>Transform</b><p>Create usable derivatives without obscuring their lineage.</p></div></li><li><span>05</span><div><b>Publish</b><p>Release trusted assets with traceable source context.</p></div></li></ol></section>
  <section class="promise"><p>Designed for interruptions, retries, and catalogs that arrive in pieces—without turning uncertainty into duplicate work.</p></section>
  <footer><span>Space Media · Origin</span><span>Early preview · 2026</span></footer>
</main>`
