'use client'

import Layout from "@/components/Layout"
import Breadcrumbs from "@/components/Breadcrumbs"
import ConfirmModal from "@/components/ConfirmModal"
import LoadingSpinner from "@/components/LoadingSpinner"
import EmptyState from "@/components/EmptyState"
import { useState, useEffect } from "react"
import axios from "axios"

export default function Categories() {
  const [name, setName] = useState('')
  const [categories, setCategories] = useState([])
  const [parentCategory, setParentCategory] = useState('')
  const [editedCategory, setEditedCategory] = useState(null)
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [categoryToDelete, setCategoryToDelete] = useState(null)

  useEffect(() => {
    fetchCategories()
  }, [])

  function fetchCategories() {
    setLoading(true)
    axios.get('/api/categories').then(result => {
      setCategories(result.data || [])
    }).catch(error => {
      console.error('Error fetching categories:', error)
    }).finally(() => {
      setLoading(false)
    })
  }

  async function saveCategory(ev) {
    ev.preventDefault()
    setSaving(true)
    try {
      if (editedCategory) {
        await axios.put('/api/categories', { _id: editedCategory._id, name, parentCategory, properties })
      } else {
        await axios.post('/api/categories', { name, parentCategory, properties })
      }
      setName('')
      setParentCategory('')
      setProperties([])
      setEditedCategory(null)
      fetchCategories()
    } catch (error) {
      console.error('Error saving category:', error)
      alert('Error saving category')
    } finally {
      setSaving(false)
    }
  }

  function editCategory(category) {
    setEditedCategory(category)
    setName(category.name)
    setParentCategory(category.parent?._id || category.parent || '')
    const formattedProperties = (category.properties || []).map(prop => {
      let valuesStr = ''
      if (Array.isArray(prop.values)) {
        valuesStr = prop.values.join(',')
      } else if (typeof prop.values === 'string') {
        valuesStr = prop.values
      }
      return {
        name: prop.name || '',
        values: valuesStr
      }
    })
    setProperties(formattedProperties)
  }

  function cancelEdit() {
    setEditedCategory(null)
    setName('')
    setParentCategory('')
    setProperties([])
  }

  function addProperty() {
    setProperties(prev => [...prev, { name: '', values: '' }])
  }

  function handlePropertyNameChange(index, propertyName) {
    setProperties(prev => {
      const newProperties = [...prev]
      newProperties[index].name = propertyName
      return newProperties
    })
  }

  function handlePropertyValuesChange(index, propertyValues) {
    setProperties(prev => {
      const newProperties = [...prev]
      newProperties[index].values = propertyValues
      return newProperties
    })
  }

  function removeProperty(index) {
    setProperties(prev => prev.filter((_, i) => i !== index))
  }

  function handleDeleteClick(id, name) {
    setCategoryToDelete({ id, name })
    setModalOpen(true)
  }

  async function handleDeleteConfirm() {
    if (!categoryToDelete) return
    
    setDeletingId(categoryToDelete.id)
    try {
      await axios.delete('/api/categories?id=' + categoryToDelete.id)
      fetchCategories()
    } catch (error) {
      console.error('Error deleting category:', error)
      alert('Error deleting category')
    } finally {
      setDeletingId(null)
      setCategoryToDelete(null)
    }
  }

  return (
    <Layout>
      <Breadcrumbs />
      <h1>Categories</h1>
      <label>{editedCategory ? 'Edit category ' + editedCategory.name : 'Create new category'}</label>
      <form onSubmit={saveCategory}>
        <div className="flex flex-col sm:flex-row gap-2 mb-2">
        <input
          className="mb-0"
          type="text"
          placeholder="Category name"
          value={name}
          onChange={ev => setName(ev.target.value)}
          required
        />
        <select className="mb-0" value={parentCategory} onChange={ev => setParentCategory(ev.target.value)}>
          <option value="">No parent category</option>
          {categories.length > 0 && categories.map(category => (
            editedCategory && editedCategory._id === category._id ? null : (
              <option key={category._id} value={category._id}>
                {category.name}
              </option>
            )
          ))}
        </select>
        </div>
        
        <div className="mb-2">
          <label className="block mb-1">Properties</label>
          <button
            type="button"
            onClick={addProperty}
            className="btn-default text-sm mb-2"
          >
            Add new property
          </button>
          {properties.length > 0 && properties.map((property, index) => (
            <div key={index} className="flex gap-1 mb-2">
              <input
                type="text"
                className="mb-0"
                placeholder="property name (example: color)"
                value={property.name}
                onChange={ev => handlePropertyNameChange(index, ev.target.value)}
              />
              <input
                type="text"
                className="mb-0"
                placeholder="values, comma separated"
                value={property.values}
                onChange={ev => handlePropertyValuesChange(index, ev.target.value)}
              />
              <button
                type="button"
                onClick={() => removeProperty(index)}
                className="btn-default"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="flex gap-2">
        <button 
          type="submit" 
          className="btn-primary py-1"
          disabled={saving}
        >
          {saving ? (
            <span className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Saving...
            </span>
          ) : (
            'Save'
          )}
        </button>
          {editedCategory && (
            <button
              type="button"
              onClick={cancelEdit}
              className="btn-default py-1"
              disabled={saving}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {!editedCategory && (
        <>
          {loading ? (
            <div className="flex items-center justify-center py-16 mt-6">
              <LoadingSpinner text="Loading categories..." />
            </div>
          ) : categories.length === 0 ? (
            <EmptyState
              title="No categories"
              description="Create your first category to start organizing your products."
              icon={
                <svg className="w-16 h-16 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM3.75 12h.007v.008H3.75V12Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm-.375 5.25h.007v.008H3.75v-.008Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                </svg>
              }
            />
          ) : (
            <div className="overflow-x-auto mt-6">
              <table className="basic">
                <thead>
                  <tr>
                    <td>Category name</td>
                    <td>Parent category</td>
                    <td className="w-32 sm:w-auto">Actions</td>
                  </tr>
                </thead>
                <tbody>
                  {categories.map(category => (
                    <tr key={category._id}>
                      <td>{category.name}</td>
                      <td>{category?.parent?.name || '-'}</td>
                      <td>
                        <div className="flex flex-col sm:flex-row gap-2">
                          <button
                            type="button"
                            className="bg-gray-600 text-white text-sm py-2 px-3 sm:px-4 rounded-lg inline-flex gap-1.5 items-center justify-center hover:bg-gray-700 transition-all duration-200 shadow-sm hover:shadow"
                            onClick={() => editCategory(category)}
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                              <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                            </svg>
                            <span className="hidden sm:inline">Edit</span>
                          </button>
                          <button
                            type="button"
                            className="bg-gray-500 text-white text-sm py-2 px-3 sm:px-4 rounded-lg inline-flex gap-1.5 items-center justify-center hover:bg-gray-600 transition-all duration-200 shadow-sm hover:shadow disabled:opacity-50 disabled:cursor-not-allowed"
                            onClick={() => handleDeleteClick(category._id, category.name)}
                            disabled={deletingId === category._id}
                          >
                            {deletingId === category._id ? (
                              <>
                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                <span className="hidden sm:inline">Deleting...</span>
                              </>
                            ) : (
                              <>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                                </svg>
                                <span className="hidden sm:inline">Delete</span>
                              </>
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      <ConfirmModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false)
          setCategoryToDelete(null)
        }}
        onConfirm={handleDeleteConfirm}
        title="Delete category?"
        message={`Are you sure you want to delete the category "${categoryToDelete?.name}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        type="danger"
      />
    </Layout>
  )
}