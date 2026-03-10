/**
 * UIKit - Button, Input, Card ve Alert bileşenlerinin tüm varyantları
 */
import { Link } from 'react-router-dom'
import Button from '../components/Button'
import Input from '../components/Input'
import Card from '../components/Card'
import Alert from '../components/Alert'

export default function UIKit() {
  return (
    <div className="font-sans w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <header className="mb-12">
        <Link
          to="/"
          className="text-primary hover:opacity-80 mb-4 inline-block"
        >
          ← Portföy&apos;e dön
        </Link>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
          UI Bileşen Kütüphanesi
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Button, Input, Card ve Alert bileşenlerinin tüm varyantları
        </p>
      </header>

      {/* Button - 4 varyant */}
      <section className="mb-16" id="button">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-6 pb-2 border-b border-gray-200 dark:border-gray-700">
          Button (4 varyant)
        </h2>
        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">
              Primary, Secondary, Danger, Ghost
            </h3>
            <div className="flex flex-wrap gap-3">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="danger">Danger</Button>
              <Button variant="ghost">Ghost</Button>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">
              Disabled
            </h3>
            <div className="flex flex-wrap gap-3">
              <Button variant="primary" disabled>Primary</Button>
              <Button variant="secondary" disabled>Secondary</Button>
              <Button variant="danger" disabled>Danger</Button>
              <Button variant="ghost" disabled>Ghost</Button>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">
              Boyutlar: sm, md, lg
            </h3>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary" size="sm">Küçük</Button>
              <Button variant="primary" size="md">Orta</Button>
              <Button variant="primary" size="lg">Büyük</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Input - 4 varyant (durum) */}
      <section className="mb-16" id="input">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-6 pb-2 border-b border-gray-200 dark:border-gray-700">
          Input (4 varyant)
        </h2>
        <div className="space-y-8 max-w-md">
          <div>
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">
              Sade (placeholder)
            </h3>
            <Input placeholder="Metin girin..." />
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">
              Label ile
            </h3>
            <Input label="E-posta adresi" placeholder="ornek@email.com" name="email" />
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">
              Help text ile
            </h3>
            <Input
              label="Kullanıcı adı"
              helpText="En az 3 karakter olmalıdır."
              name="username"
            />
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">
              Hata durumu
            </h3>
            <Input
              label="Şifre"
              error="Şifre en az 8 karakter olmalıdır."
              name="password"
              type="password"
            />
          </div>
        </div>
      </section>

      {/* Card - 3 varyant */}
      <section className="mb-16" id="card">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-6 pb-2 border-b border-gray-200 dark:border-gray-700">
          Card (3 varyant)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card variant="elevated" title="Elevated (Gölgeli)">
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              shadow-lg ile gölgeli kart varyantı.
            </p>
          </Card>
          <Card variant="outlined" title="Outlined (Çerçeveli)">
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Border ile çerçeveli kart varyantı.
            </p>
          </Card>
          <Card variant="filled" title="Filled (Dolu)">
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Arka plan rengi ile dolu kart varyantı.
            </p>
          </Card>
        </div>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card
            variant="elevated"
            title="Resimli Kart"
            image={
              <img
                src="https://placehold.co/400x160/646cff/ffffff?text=Görsel"
                alt=""
                className="w-full h-40 object-cover"
              />
            }
            footer={<Button variant="primary" size="sm">Detay</Button>}
          >
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Image ve footer alanları ile tam kart.
            </p>
          </Card>
        </div>
      </section>

      {/* Alert - 4 varyant */}
      <section className="mb-16" id="alert">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-6 pb-2 border-b border-gray-200 dark:border-gray-700">
          Alert (4 varyant)
        </h2>
        <div className="space-y-4 max-w-2xl">
          <Alert variant="info">
            <strong>Bilgi:</strong> Bu bir bilgi mesajıdır.
          </Alert>
          <Alert variant="success">
            <strong>Başarılı:</strong> İşleminiz tamamlandı.
          </Alert>
          <Alert variant="warning">
            <strong>Uyarı:</strong> Lütfen dikkatli olun.
          </Alert>
          <Alert variant="error">
            <strong>Hata:</strong> Bir sorun oluştu.
          </Alert>
          <div>
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">
              Dismissible (Kapatılabilir)
            </h3>
            <Alert variant="info" dismissible>
              Bu mesaj kapatılabilir.
            </Alert>
          </div>
        </div>
      </section>

      <footer className="pt-8 border-t border-gray-200 dark:border-gray-700 text-sm text-gray-500 dark:text-gray-400">
        UIKit sayfası — 15+ bileşen varyantı
      </footer>
    </div>
  )
}
