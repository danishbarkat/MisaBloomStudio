import { supabase } from './supabase'
import {
  rowToProduct,
  productToRow,
  rowToSiteContent,
  siteContentToRow,
  defaultSiteContent,
} from './mappers'

export { defaultSiteContent }

export async function loadProducts() {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: true })
  if (error) throw error
  return (data || []).map(rowToProduct)
}

export async function insertProduct(product) {
  const { data, error } = await supabase
    .from('products')
    .insert(productToRow(product))
    .select()
    .single()
  if (error) throw error
  return rowToProduct(data)
}

export async function updateProductRow(id, updates) {
  const { data, error } = await supabase
    .from('products')
    .update(productToRow(updates))
    .eq('id', id)
    .select()
    .single()
  if (error) throw error
  return rowToProduct(data)
}

export async function deleteProductRow(id) {
  const { error } = await supabase.from('products').delete().eq('id', id)
  if (error) throw error
}

export async function loadSiteContent() {
  const { data, error } = await supabase
    .from('site_content')
    .select('*')
    .eq('id', 1)
    .maybeSingle()
  if (error) throw error
  return data ? rowToSiteContent(data) : { ...defaultSiteContent }
}

export async function saveSiteContent(content) {
  const { error } = await supabase
    .from('site_content')
    .upsert(siteContentToRow(content))
  if (error) throw error
}

export async function uploadProductMedia(file) {
  const ext = (file.name.split('.').pop() || 'bin').toLowerCase()
  const path = `products/${crypto.randomUUID()}.${ext}`
  const { error } = await supabase.storage
    .from('product-media')
    .upload(path, file, { contentType: file.type })
  if (error) throw error
  return supabase.storage.from('product-media').getPublicUrl(path).data.publicUrl
}
