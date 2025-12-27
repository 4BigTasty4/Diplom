'use client'

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import axios from "axios"
import { HashLoader } from "react-spinners"
import { ReactSortable } from "react-sortablejs"

export default function ProductForm({
    _id,
    title: existingTitle, 
    description: existingDescription, 
    price: existingPrice,
    images: existingImages,
    category: assignedCategory,
    properties: existingProperties,
}) {
    const [category, setCategory] = useState(assignedCategory || '')
    const [title, setTitle] = useState(existingTitle || "")
    const [description, setDescription] = useState(existingDescription || "")
    const [price, setPrice] = useState(existingPrice || "")
    const [images, setImages] = useState(existingImages || [])
    const [isUploading, setIsUploading] = useState(false)
    const [saving, setSaving] = useState(false)
    const [categories, setCategories] = useState([])
    const [categoriesLoading, setCategoriesLoading] = useState(true)
    const [productProperties, setProductProperties] = useState(existingProperties || {})
    const router = useRouter()
    
    useEffect(() => {
      setCategoriesLoading(true)
      axios.get('/api/categories').then(result => {
        setCategories(result.data || [])
      }).catch(error => {
        console.error('Error fetching categories:', error)
      }).finally(() => {
        setCategoriesLoading(false)
      })
    }, [])
  
      async function saveProduct(ev) {
        ev.preventDefault()
        setSaving(true)
        try {
          const data = { title, description, price, images, category, properties: productProperties }
          if (_id) {
            await axios.put('/api/products', {_id, ...data})
          } else {
            await axios.post('/api/products', data)
          }
          router.push("/products")
        } catch (error) {
          console.error('Error saving product:', error)
          alert('Error saving product')
          setSaving(false)
        }
      }
    
      async function uploadImages(ev) {
        const files = ev.target?.files
        if (!files?.length) return
        setIsUploading(true)
  
        const data = new FormData()
        for (const file of files) {
          data.append('file', file)
        }
  
        const res = await axios.post('/api/upload', data);
        setImages(oldImages => {
          return [...oldImages, ...res.data];
        })
        setIsUploading(false)
      }

    function removeImage(index) {
      setImages(prev => prev.filter((_, i) => i !== index))
    }

    function updateImagesOrder(sortedImages) {
      setImages(sortedImages)
    }

    const propertiesToFill = [];
    const propertiesMap = new Map();

    if (categories.length > 0 && category) {
        let catInfo = categories.find(({ _id }) => _id === category);
        
        const categoryChain = [];
        let currentCat = catInfo;
        
        while (currentCat) {
            categoryChain.unshift(currentCat);
            
            let parentCat = null;
            if (currentCat.parent) {
                if (typeof currentCat.parent === 'object' && currentCat.parent._id) {
                    parentCat = currentCat.parent;
                } else {
                    const parentId = typeof currentCat.parent === 'object' ? currentCat.parent._id : currentCat.parent;
                    parentCat = categories.find(({ _id }) => _id === parentId || String(_id) === String(parentId));
                }
            }
            currentCat = parentCat;
        }
        
        categoryChain.forEach(cat => {
            if (cat?.properties && Array.isArray(cat.properties)) {
                cat.properties.forEach(prop => {
                    if (prop.name && !propertiesMap.has(prop.name)) {
                        propertiesMap.set(prop.name, prop);
                    }
                });
            }
        });
    }
    
    propertiesToFill.push(...Array.from(propertiesMap.values()));

    function setProductProperty(propName, value) {
        setProductProperties(prev => {
            const newProps = {...prev}
            newProps[propName] = value
            return newProps
        })
    }


    
    return (
        <form onSubmit={saveProduct} className="max-w-3xl">
          <div className="mb-6">
            <label>Product name</label>
            <input 
              type="text" 
              placeholder="Enter product name" 
              value={title} 
              onChange={(ev) => setTitle(ev.target.value)}
            />
          </div>

          <div className="mb-6">
            <label>Category</label>
            {categoriesLoading ? (
              <div className="border border-gray-200 rounded-lg px-4 py-2.5 bg-gray-50">
                <span className="text-sm text-gray-500">Loading categories...</span>
              </div>
            ) : (
              <select 
                value={category} 
                onChange={ev => {
                  setCategory(ev.target.value)
                  setProductProperties({})
                }}
              >
                <option value="">Uncategorized</option>
                {categories.length > 0 && categories.map(category => (
                  <option key={category._id} value={category._id}>
                    {category.name}
                  </option>
                ))}
              </select>
            )}
          </div>

          {propertiesToFill.length > 0 && propertiesToFill.map((p, index) => (    
            <div key={p.name + index} className="mb-6">
              <label>
                {p.name[0].toUpperCase() + p.name.slice(1)}
              </label>
              <select 
                value={productProperties[p.name] || ''} 
                onChange={ev => setProductProperty(p.name, ev.target.value)}
              >
                <option value="">No {p.name}</option>
                {p.values && p.values.map((v, i) => (
                  <option key={i} value={v}>{v}</option>
                ))}
              </select>
            </div>
          ))}

          <div className="mb-6">
            <label>Photos</label>
            <div className="flex flex-wrap gap-3">
              <ReactSortable 
                list={images.map((link, index) => ({ id: index, link }))} 
                setList={(newList) => updateImagesOrder(newList.map(item => item.link))}
                className="flex flex-wrap gap-3"
              >
                {images.map((link, index) => (
                  <div 
                    key={`${link}-${index}`} 
                    className="relative group cursor-move"
                  >
                    <div className="w-28 h-28 bg-white p-1.5 shadow-soft rounded-lg border border-gray-200 overflow-hidden hover:shadow-medium transition-shadow">
                      <Image 
                        src={link} 
                        alt="Product" 
                        width={112} 
                        height={112} 
                        className="rounded-md w-full h-full object-cover pointer-events-none"
                        unoptimized
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute -top-2 -right-2 bg-gray-500 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-all z-10 shadow-medium hover:bg-gray-600"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                ))}
              </ReactSortable>
              {isUploading && (
                <div className="w-28 h-28 border-2 border-dashed border-gray-300 text-center flex flex-col items-center justify-center text-sm gap-1 text-gray-500 rounded-lg bg-gray-50">
                  <HashLoader size={30} color="#6b7280" />
                </div>
              )}
              <label className="w-28 h-28 border-2 border-dashed border-gray-300 text-center cursor-pointer flex flex-col items-center justify-center text-sm gap-1 text-gray-500 rounded-lg bg-gray-50 hover:bg-gray-100 hover:border-gray-400 transition-all hover:shadow-soft">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
                </svg>
                <div className="text-xs font-medium">Upload</div>
                <input type="file" onChange={uploadImages} multiple className="hidden" accept="image/*"/>
              </label>
            </div>
          </div>

          <div className="mb-6">
            <label>Description</label>
            <textarea 
              placeholder="Enter product description" 
              value={description} 
              onChange={(ev) => setDescription(ev.target.value)}
              rows={5}
            ></textarea>
          </div>

          <div className="mb-8">
            <label>Price (in USD)</label>
            <input 
              type="number" 
              placeholder="0.00" 
              value={price} 
              onChange={(ev) => setPrice(ev.target.value)}
              step="0.01"
              min="0"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button 
              className="btn-primary" 
              type="submit"
              disabled={saving}
            >
              {saving ? (
                <span className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Saving...
                </span>
              ) : (
                'Save Product'
              )}
            </button>
            <button 
              type="button"
              onClick={() => router.push("/products")}
              className="btn-default"
              disabled={saving}
            >
              Cancel
            </button>
          </div>
        </form>
    )
  }
  