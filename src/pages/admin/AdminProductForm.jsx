import { useState, useEffect, useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import AdminLayout from '../../components/AdminLayout'
import { useProducts } from '../../hooks/useProducts'
import { useObjectUrl } from '../../hooks/useObjectUrl'
import './Admin.css'

const MAX_VIDEO_BYTES = 50 * 1024 * 1024

export default function AdminProductForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { products, loading, addProduct, updateProduct } = useProducts()
  const isEdit = Boolean(id)
  const existing = isEdit ? products.find((p) => p.id === id) : null

  const availableCategories = useMemo(() => {
    const set = new Set(products.map((p) => p.category))
    if (set.size === 0) return ['bouquets', 'bags', 'quran-covers', 'gajra']
    return Array.from(set)
  }, [products])

  const [name, setName] = useState('')
  const [category, setCategory] = useState('')
  const [isNewCategory, setIsNewCategory] = useState(false)
  const [customCategory, setCustomCategory] = useState('')
  const [description, setDescription] = useState('')
  const [colorsText, setColorsText] = useState('')
  const [sizeGuide, setSizeGuide] = useState('')
  const [imageFile, setImageFile] = useState(null)
  const [videoFile, setVideoFile] = useState(null)
  const [videoError, setVideoError] = useState('')
  const [initialized, setInitialized] = useState(!isEdit)

  useEffect(() => {
    if (!isEdit && !category && availableCategories.length) {
      setCategory(availableCategories[0])
    }
  }, [isEdit, category, availableCategories])

  useEffect(() => {
    if (isEdit && existing && !initialized) {
      setName(existing.name)
      setDescription(existing.description)
      setColorsText((existing.colors || []).join(', '))
      setSizeGuide(existing.sizeGuide || '')
      if (availableCategories.includes(existing.category)) {
        setCategory(existing.category)
      } else {
        setIsNewCategory(true)
        setCustomCategory(existing.category)
      }
      setInitialized(true)
    }
  }, [isEdit, existing, initialized, availableCategories])

  const newImagePreview = useObjectUrl(imageFile)
  const existingImagePreview = useObjectUrl(existing?.imageBlob)
  const newVideoPreview = useObjectUrl(videoFile)
  const existingVideoPreview = useObjectUrl(existing?.videoBlob)

  const imagePreviewSrc =
    newImagePreview || existingImagePreview || (existing && existing.image) || null
  const videoPreviewSrc = newVideoPreview || existingVideoPreview || null

  function handleVideoChange(e) {
    const file = e.target.files[0]
    if (!file) return
    if (file.size > MAX_VIDEO_BYTES) {
      setVideoError('Video is too large — please keep it under 50MB.')
      setVideoFile(null)
      return
    }
    setVideoError('')
    setVideoFile(file)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const finalCategory = isNewCategory ? customCategory.trim() : category
    const colors = colorsText
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean)
    const payload = { name, category: finalCategory, description, colors, sizeGuide }
    if (imageFile) payload.imageBlob = imageFile
    if (videoFile) payload.videoBlob = videoFile

    if (isEdit) {
      await updateProduct(id, payload)
    } else {
      if (!imageFile) {
        window.alert('Please upload a product photo.')
        return
      }
      await addProduct(payload)
    }
    navigate('/admin/products')
  }

  if (isEdit && loading) {
    return (
      <AdminLayout title="Edit Product">
        <p>Loading…</p>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout title={isEdit ? 'Edit Product' : 'Add Product'}>
      <form className="admin-form" onSubmit={handleSubmit}>
        <label>
          Name
          <input value={name} onChange={(e) => setName(e.target.value)} required />
        </label>

        <label>
          Category
          <select
            value={isNewCategory ? '__new__' : category}
            onChange={(e) => {
              if (e.target.value === '__new__') {
                setIsNewCategory(true)
              } else {
                setIsNewCategory(false)
                setCategory(e.target.value)
              }
            }}
          >
            {availableCategories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
            <option value="__new__">+ Add new category</option>
          </select>
        </label>
        {isNewCategory && (
          <label>
            New category name
            <input
              value={customCategory}
              onChange={(e) => setCustomCategory(e.target.value)}
              placeholder="e.g. wall-hangings"
              required
            />
          </label>
        )}

        <label>
          Description
          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </label>

        <label>
          Colors (comma-separated, optional)
          <input
            value={colorsText}
            onChange={(e) => setColorsText(e.target.value)}
            placeholder="e.g. Red, Ivory, Dusty Rose"
          />
        </label>

        <label>
          Size Guide (optional)
          <textarea
            rows={3}
            value={sizeGuide}
            onChange={(e) => setSizeGuide(e.target.value)}
            placeholder="e.g. Bouquet stands approx. 10 inches tall; bag measures 8 x 5 inches"
          />
        </label>

        <label>
          Product Photo
          <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files[0] || null)} />
        </label>
        {imagePreviewSrc && <img src={imagePreviewSrc} alt="Preview" className="admin-image-preview" />}

        <label>
          Product Video (optional, max 50MB)
          <input type="file" accept="video/*" onChange={handleVideoChange} />
        </label>
        {videoError && <p className="admin-error">{videoError}</p>}
        {videoPreviewSrc && <video src={videoPreviewSrc} controls className="admin-video-preview" />}

        <div className="admin-form-actions">
          <button type="submit" className="btn btn-primary">Save</button>
          <button type="button" className="btn btn-outline" onClick={() => navigate('/admin/products')}>
            Cancel
          </button>
        </div>
      </form>
    </AdminLayout>
  )
}
