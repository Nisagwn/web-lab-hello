// src/App.tsx - Semantik HTML5 Yapısı
import './App.css'

function App() {
  return (
    <div style={{ padding: '40px', fontFamily: 'Arial' }}>
      {/* Klavye kullanıcıları için Skip Link - ana içeriğe atla */}
      <a href="#main-content" className="skip-link">
        Ana içeriğe atla
      </a>

      <header>
        <nav aria-label="Ana navigasyon">
          <a href="/" style={{ color: '#646cff', textDecoration: 'none', fontWeight: 'bold', fontSize: '1.5rem' }}>
            Nisa Güven - Web Portfolio
          </a>
          <ul style={{ listStyle: 'none', display: 'flex', gap: '1rem', marginTop: '1rem', padding: 0 }}>
            <li><a href="#hakkimda">Hakkımda</a></li>
            <li><a href="#projeler">Projeler</a></li>
            <li><a href="#iletisim">İletişim</a></li>
          </ul>
        </nav>
      </header>

      <main id="main-content" tabIndex={-1}>
        <h1 style={{ color: '#646cff', textAlign: 'center' }}>Nisa Güven - Web Portfolio</h1>

        <section id="hakkimda" aria-labelledby="hakkimda-baslik">
          <h2 id="hakkimda-baslik">Hakkımda</h2>
          <figure>
            <img
              src="https://placehold.co/200x200/646cff/ffffff?text=Profil"
              alt="Nisa Güven profil fotoğrafı"
              width="200"
              height="200"
            />
            <figcaption>Web Geliştirici</figcaption>
          </figure>
          <div className="card">
            <p><strong>Bölüm:</strong> Web Tasarımı ve Programlama</p>
            <p><strong>Hedef:</strong> Full-stack developer olmak.</p>
          </div>
          <p>Kullandığım teknolojiler:</p>
          <ul>
            <li>React</li>
            <li>TypeScript</li>
            <li>Vite</li>
          </ul>
        </section>

        <section id="projeler" aria-labelledby="projeler-baslik">
          <h2 id="projeler-baslik">Projeler</h2>
          <article>
            <h3>Kişisel Portfolio Sitesi</h3>
            <p>Semantik HTML ve erişilebilirlik odaklı tek sayfalık portföy.</p>
            <p><em>React, TypeScript, Vite</em></p>
          </article>
          <article>
            <h3>E-Ticaret Demo</h3>
            <p>Ürün listeleme ve sepet işlemleri içeren demo uygulama.</p>
            <p><em>React, CSS</em></p>
          </article>
        </section>

        <section id="iletisim" aria-labelledby="iletisim-baslik">
          <h2 id="iletisim-baslik">İletişim</h2>
          <form action="#" method="POST" noValidate>
            <fieldset>
              <legend>İletişim Formu</legend>

              <div className="form-group">
                <label htmlFor="name">Ad Soyad:</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  minLength={2}
                  aria-describedby="name-error"
                />
                <small id="name-error" className="error-msg" role="alert"></small>
              </div>

              <div className="form-group">
                <label htmlFor="email">E-posta:</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  aria-describedby="email-error"
                />
                <small id="email-error" className="error-msg" role="alert"></small>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Konu:</label>
                <select
                  id="subject"
                  name="subject"
                  required
                  aria-describedby="subject-error"
                >
                  <option value="">-- Seçiniz --</option>
                  <option value="is">İş Teklifi</option>
                  <option value="soru">Soru</option>
                  <option value="oneri">Öneri</option>
                </select>
                <small id="subject-error" className="error-msg" role="alert"></small>
              </div>

              <div className="form-group">
                <label htmlFor="message">Mesajınız:</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  minLength={10}
                  aria-describedby="message-error"
                />
                <small id="message-error" className="error-msg" role="alert"></small>
              </div>

              <button type="submit">Gönder</button>
            </fieldset>
          </form>
        </section>
      </main>

      <footer style={{ marginTop: '50px', fontSize: '0.8rem' }}>
        © 2024 - Bu proje bir Web Lab uygulamasıdır.
      </footer>
    </div>
  )
}

export default App