// src/App.tsx - Güncellenmiş Hali
import './App.css'

function App() {
  return (
    <div className="container">
      <h1>Merhaba, Ben Nisa Güven</h1>
      <p>Geleceğin Web Geliştiricisi | Yazılım Mühendisliği Bölümü</p>
      
      <section className="bio">
        <h2>Kısa Tanıtım</h2>
        <p>Teknolojiye olan merakım sayesinde modern web araçlarını öğreniyorum.</p>
      </section>

      <section className="hobbies">
        <h2>Hobilerim</h2>
        <ul>
          <li>Kod Yazmak (Özellikle React!)</li>
          <li>Yeni Teknolojileri Takip Etmek</li>
          <li>Satranç ve Yüzme</li>
        </ul>
      </section>
    </div>
  )
}

export default App