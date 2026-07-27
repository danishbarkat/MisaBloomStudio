import { useState, useEffect } from 'react'
import AdminLayout from '../../components/AdminLayout'
import { useSiteContent } from '../../hooks/useSiteContent'
import './Admin.css'

export default function AdminContentEditor() {
  const { content, updateContent } = useSiteContent()
  const [form, setForm] = useState(content)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    setForm(content)
  }, [content])

  function handleChange(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
    setSaved(false)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    try {
      await updateContent(form)
      setSaved(true)
    } catch (err) {
      console.error('Failed to save site content:', err)
      setError(err.message || 'Something went wrong while saving. Please try again.')
    }
  }

  return (
    <AdminLayout title="Site Content">
      <form className="admin-form" onSubmit={handleSubmit}>
        <h2 className="admin-form-section">Home</h2>
        <label>
          Hero Title
          <input value={form.heroTitle} onChange={(e) => handleChange('heroTitle', e.target.value)} />
        </label>
        <label>
          Hero Subtitle
          <textarea
            rows={2}
            value={form.heroSubtitle}
            onChange={(e) => handleChange('heroSubtitle', e.target.value)}
          />
        </label>

        <h2 className="admin-form-section">About</h2>
        <label>
          About Title
          <input value={form.aboutTitle} onChange={(e) => handleChange('aboutTitle', e.target.value)} />
        </label>
        <label>
          About Story
          <textarea
            rows={4}
            value={form.aboutBody}
            onChange={(e) => handleChange('aboutBody', e.target.value)}
          />
        </label>

        <h2 className="admin-form-section">Contact</h2>
        <label>
          Contact Title
          <input value={form.contactTitle} onChange={(e) => handleChange('contactTitle', e.target.value)} />
        </label>
        <label>
          Contact Subtitle
          <textarea
            rows={2}
            value={form.contactSubtitle}
            onChange={(e) => handleChange('contactSubtitle', e.target.value)}
          />
        </label>

        <h2 className="admin-form-section">Footer</h2>
        <label>
          Footer Tagline
          <input
            value={form.footerTagline}
            onChange={(e) => handleChange('footerTagline', e.target.value)}
          />
        </label>

        {error && <p className="admin-error">{error}</p>}
        <div className="admin-form-actions">
          <button type="submit" className="btn btn-primary">Save Changes</button>
          {saved && <span className="admin-saved-msg">Saved!</span>}
        </div>
      </form>
    </AdminLayout>
  )
}
