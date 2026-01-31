'use client'

import { useForm, SubmitHandler } from 'react-hook-form'
import { useState } from 'react'
import styles from './ProductFrom.module.scss'

type FormValues = {
  name: string
  description: string
  price: number
  discount: number
  category: string
  brand: string
  stock: number
  sku: string
  tags: string
  images: FileList
}

export default function ProductForm() {
  const { register, handleSubmit, reset } = useForm<FormValues>()
  const [loading, setLoading] = useState(false)

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setLoading(true)

    const formData = new FormData()
    formData.append('name', data.name)
    formData.append('description', data.description)
    formData.append('price', String(data.price))
    formData.append('discount', String(data.discount))
    formData.append('category', data.category)
    formData.append('brand', data.brand)
    formData.append('stock', String(data.stock))
    formData.append('sku', data.sku)
    formData.append('tags', JSON.stringify(data.tags.split(',')))

    for (let i = 0; i < data.images.length; i++) {
      formData.append('images', data.images[i])
    }

    try {
      const res = await fetch('http://localhost:5000/api/products/create', {
        method: 'POST',
        body: formData,
      })

      if (!res.ok) {
        const errText = await res.text()
        throw new Error(errText || 'Fetch failed')
      }

      const resData = await res.json()
      console.log(resData)
      alert('Product Created!')
      reset()
    } catch (err: any) {
      console.error('API Error:', err.message)
      alert('Error: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.formContainer}>
      <h1 className={styles.formTitle}>Create Product</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          type="text"
          placeholder="Name"
          className={styles.inputField}
          {...register('name', { required: true })}
        />
        <textarea
          placeholder="Description"
          className={styles.textareaField}
          {...register('description')}
        />
        <input
          type="number"
          placeholder="Price"
          className={styles.inputField}
          {...register('price', { required: true, valueAsNumber: true })}
        />
        <input
          type="number"
          placeholder="Discount"
          className={styles.inputField}
          {...register('discount', { valueAsNumber: true })}
        />
        <input
          type="text"
          placeholder="Category"
          className={styles.inputField}
          {...register('category')}
        />
        <input
          type="text"
          placeholder="Brand"
          className={styles.inputField}
          {...register('brand')}
        />
        <input
          type="number"
          placeholder="Stock"
          className={styles.inputField}
          {...register('stock', { valueAsNumber: true })}
        />
        <input
          type="text"
          placeholder="SKU"
          className={styles.inputField}
          {...register('sku')}
        />
        <input
          type="text"
          placeholder="Tags (comma separated)"
          className={styles.inputField}
          {...register('tags')}
        />
        <input
          type="file"
          multiple
          className={styles.fileInput}
          {...register('images')}
        />
        <button
          type="submit"
          className={styles.submitButton}
          disabled={loading}
        >
          {loading ? 'Creating...' : 'Create Product'}
        </button>
      </form>
    </div>
  )
}
