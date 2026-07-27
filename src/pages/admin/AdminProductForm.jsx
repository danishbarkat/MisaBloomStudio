import { useState, useEffect, useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import AdminLayout from '../../components/AdminLayout'
import { useProducts } from '../../hooks/useProducts'
import { useObjectUrls } from '../../hooks/useObjectUrls'
import { uploadProductMedia } from '../../lib/db'
import StarRating from '../../components/StarRating'
import './Admin.css'

const MAX_VIDEO_BYTES = 50 * 1024 * 1024
const MAX_IMAGES = 6
const MAX_VIDEOS = 2
const DEFAULT_COLOR_HEX = '#c97b84'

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
  const [rating, setRating] = useState(0)
  const [reviewCount, setReviewCount] = useState(0)
  const [sizeGuide, setSizeGuide] = useState('')
  const [colors, setColors] = useState([])
  const [colorNameInput, setColorNameInput] = useState('')
  const [colorHexInput, setColorHexInput] = useState(DEFAULT_COLOR_HEX)

  const [keptImageUrls, setKeptImageUrls] = useState([])
  const [newImageFiles, setNewImageFiles] = useState([])
  const [imageError, setImageError] = useState('')

  const [keptVideoUrls, setKeptVideoUrls] = useState([])
  const [newVideoFiles, setNewVideoFiles] = useState([])
  const [videoError, setVideoError] = useState('')

  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState('')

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
      setRating(existing.rating || 0)
      setReviewCount(existing.reviewCount || 0)
      setSizeGuide(existing.sizeGuide || '')
      setColors(existing.colors || [])
      setKeptImageUrls(existing.images || [])
      setKeptVideoUrls(existing.videos || [])
      if (availableCategories.includes(existing.category)) {
        setCategory(existing.category)
      } else {
        setIsNewCategory(true)
        setCustomCategory(existing.category)
      }
      setInitialized(true)
    }
  }, [isEdit, existing, initialized, availableCategories])

  const newImagePreviewUrls = useObjectUrls(newImageFiles)
  const newVideoPreviewUrls = useObjectUrls(newVideoFiles)

  const totalImages = keptImageUrls.length + newImageFiles.length
  const totalVideos = keptVideoUrls.length + newVideoFiles.length

  function handleImageFilesChange(e) {
    const files = Array.from(e.target.files || [])
    const remaining = MAX_IMAGES - totalImages
    if (files.length > remaining) {
      setImageError(`You can add up to ${MAX_IMAGES} photos total — only ${remaining} more allowed.`)
    } else {
      setImageError('')
    }
    setNewImageFiles((prev) => [...prev, ...files.slice(0, remaining)])
    e.target.value = ''
  }

  function handleVideoFilesChange(e) {
    const files = Array.from(e.target.files || [])
    const tooBig = files.find((f) => f.size > MAX_VIDEO_BYTES)
    if (tooBig) {
      setVideoError('Each video must be under 50MB.')
      e.target.value = ''
      return
    }
    const remaining = MAX_VIDEOS - totalVideos
    if (files.length > remaining) {
      setVideoError(`You can add up to ${MAX_VIDEOS} videos total — only ${remaining} more allowed.`)
    } else {
      setVideoError('')
    }
    setNewVideoFiles((prev) => [...prev, ...files.slice(0, remaining)])
    e.target.value = ''
  }

  function handleAddColor() {
    const name = colorNameInput.trim()
    if (!name) return
    setColors((prev) => [...prev, { name, hex: colorHexInput }])
    setColorNameInput('')
    setColorHexInput(DEFAULT_COLOR_HEX)
  }

  function handleRemoveColor(index) {
    setColors((prev) => prev.filter((_, i) => i !== index))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (totalImages === 0) {
      window.alert('Please add at least one product photo.')
      return
    }
    setSaving(true)
    setSaveError('')
    try {
      const uploadedImageUrls = []
      for (const file of newImageFiles) {
        uploadedImageUrls.push(await uploadProductMedia(file))
      }
      const uploadedVideoUrls = []
      for (const file of newVideoFiles) {
        uploadedVideoUrls.push(await uploadProductMedia(file))
      }

      const finalCategory = isNewCategory ? customCategory.trim() : category
      const payload = {
        name,
        category: finalCategory,
        description,
        rating: Number(rating) || 0,
        reviewCount: Number(reviewCount) || 0,
        sizeGuide,
        colors,
        images: [...keptImageUrls, ...uploadedImageUrls],
        videos: [...keptVideoUrls, ...uploadedVideoUrls],
      }

      if (isEdit) {
        await updateProduct(id, payload)
      } else {
        await addProduct(payload)
      }
      navigate('/admin/products')
    } catch (err) {
      console.error('Failed to save product:', err)
      setSaveError(err.message || 'Something went wrong while saving. Please try again.')
      setSaving(false)
    }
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
          Rating (optional, 0&ndash;5)
          <div className="admin-rating-row">
            <input
              type="number"
              min="0"
              max="5"
              step="0.5"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              className="admin-rating-input"
            />
            <span>out of 5</span>
            <input
              type="number"
              min="0"
              step="1"
              value={reviewCount}
              onChange={(e) => setReviewCount(e.target.value)}
              className="admin-rating-input"
              placeholder="0"
            />
            <span>review count</span>
            {rating > 0 && <StarRating rating={Number(rating)} reviewCount={Number(reviewCount)} />}
          </div>
        </label>

        <label>
          Colors (optional)
        </label>
        {colors.length > 0 && (
          <div className="admin-color-list">
            {colors.map((c, i) => (
              <span key={`${c.name}-${i}`} className="admin-color-chip">
                <span className="admin-color-swatch" style={{ background: c.hex }} />
                {c.name}
                <button type="button" onClick={() => handleRemoveColor(i)} aria-label={`Remove ${c.name}`}>
                  &times;
                </button>
              </span>
            ))}
          </div>
        )}
        <div className="admin-color-add-row">
          <input
            type="text"
            placeholder="Color name (e.g. Blush Pink)"
            value={colorNameInput}
            onChange={(e) => setColorNameInput(e.target.value)}
          />
          <input
            type="color"
            value={colorHexInput}
            onChange={(e) => setColorHexInput(e.target.value)}
            className="admin-color-picker"
          />
          <button type="button" className="btn btn-outline btn-sm" onClick={handleAddColor}>
            + Add Color
          </button>
        </div>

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
          Product Photos ({totalImages}/{MAX_IMAGES})
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageFilesChange}
            disabled={totalImages >= MAX_IMAGES}
          />
        </label>
        {imageError && <p className="admin-error">{imageError}</p>}
        <div className="admin-media-grid">
          {keptImageUrls.map((url, i) => (
            <div key={`kept-url-${i}`} className="admin-media-thumb">
              <img src={url} alt="" />
              <button
                type="button"
                className="admin-media-remove"
                onClick={() => setKeptImageUrls((prev) => prev.filter((_, idx) => idx !== i))}
              >
                &times;
              </button>
            </div>
          ))}
          {newImageFiles.map((file, i) => (
            <div key={`new-img-${i}`} className="admin-media-thumb">
              <img src={newImagePreviewUrls[i]} alt="" />
              <button
                type="button"
                className="admin-media-remove"
                onClick={() => setNewImageFiles((prev) => prev.filter((_, idx) => idx !== i))}
              >
                &times;
              </button>
            </div>
          ))}
        </div>

        <label>
          Product Videos ({totalVideos}/{MAX_VIDEOS}, max 50MB each)
          <input
            type="file"
            accept="video/*"
            multiple
            onChange={handleVideoFilesChange}
            disabled={totalVideos >= MAX_VIDEOS}
          />
        </label>
        {videoError && <p className="admin-error">{videoError}</p>}
        <div className="admin-media-grid">
          {keptVideoUrls.map((url, i) => (
            <div key={`kept-video-${i}`} className="admin-media-thumb admin-media-thumb-video">
              <video src={url} controls />
              <button
                type="button"
                className="admin-media-remove"
                onClick={() => setKeptVideoUrls((prev) => prev.filter((_, idx) => idx !== i))}
              >
                &times;
              </button>
            </div>
          ))}
          {newVideoFiles.map((file, i) => (
            <div key={`new-video-${i}`} className="admin-media-thumb admin-media-thumb-video">
              <video src={newVideoPreviewUrls[i]} controls />
              <button
                type="button"
                className="admin-media-remove"
                onClick={() => setNewVideoFiles((prev) => prev.filter((_, idx) => idx !== i))}
              >
                &times;
              </button>
            </div>
          ))}
        </div>

        {saveError && <p className="admin-error">{saveError}</p>}
        <div className="admin-form-actions">
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving…' : 'Save'}
          </button>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => navigate('/admin/products')}
            disabled={saving}
          >
            Cancel
          </button>
        </div>
      </form>
    </AdminLayout>
  )
}
