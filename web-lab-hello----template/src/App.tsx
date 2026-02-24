// src/App.tsx - Son Hali
import './App.css'

function App() {
  return (
    <div style={{ padding: '40px', textAlign: 'center', fontFamily: 'Arial' }}>
      <header>
        <h1 style={{ color: '#646cff' }}>Nisa Güven - Web Portfolio</h1>
      </header>
      
      <main>
        <div className="card">
          <p><strong>Bölüm:</strong> Web Tasarımı ve Programlama</p>
          <p><strong>Hedef:</strong> Full-stack developer olmak.</p>
        </div>

        <section style={{ marginTop: '20px' }}>
          <h3>İlgi Alanlarım</h3>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
            <span>#React</span>
            <span>#TypeScript</span>
            <span>#Vite</span>
          </div>
        </section>
      </main>

      <footer style={{ marginTop: '50px', fontSize: '0.8rem' }}>
        © 2024 - Bu proje bir Web Lab uygulamasıdır.
      </footer>
    </div>
  )
}

export default App