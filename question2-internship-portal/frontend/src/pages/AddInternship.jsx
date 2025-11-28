import { useState } from 'react'
import axios from 'axios'

function AddInternship() {
  const [formData, setFormData] = useState({
    company: '',
    role: '',
    duration: '',
    stipend: ''
  })
  const [message, setMessage] = useState('')
  const [isSuccess, setIsSuccess] = useState(false)
  const [errors, setErrors] = useState({})

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.company.trim()) {
      newErrors.company = 'Company name is required'
    } else if (formData.company.length < 2) {
      newErrors.company = 'Company name must be at least 2 characters'
    } else if (!/^[a-zA-Z0-9\s&.,-]+$/.test(formData.company)) {
      newErrors.company = 'Company name contains invalid characters'
    }

    if (!formData.role.trim()) {
      newErrors.role = 'Role is required'
    } else if (formData.role.length < 2) {
      newErrors.role = 'Role must be at least 2 characters'
    } else if (!/^[a-zA-Z0-9\s&.,-]+$/.test(formData.role)) {
      newErrors.role = 'Role contains invalid characters'
    }

    if (!formData.duration.trim()) {
      newErrors.duration = 'Duration is required'
    } else if (!/^\d+\s*(month|months|week|weeks|day|days|year|years)$/i.test(formData.duration)) {
      newErrors.duration = 'Enter like "3 months" or "6 weeks"'
    }

    if (!formData.stipend) {
      newErrors.stipend = 'Stipend is required'
    } else if (Number(formData.stipend) < 0) {
      newErrors.stipend = 'Stipend cannot be negative'
    } else if (Number(formData.stipend) > 10000000) {
      newErrors.stipend = 'Stipend seems too high'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateForm()) return
    
    try {
      await axios.post('http://localhost:5001/api/internships', {
        ...formData,
        stipend: Number(formData.stipend)
      })
      setMessage('Internship added successfully!')
      setIsSuccess(true)
      setFormData({ company: '', role: '', duration: '', stipend: '' })
      setErrors({})
      setTimeout(() => setMessage(''), 3000)
    } catch (err) {
      setMessage(err.response?.data?.error || 'Error adding internship')
      setIsSuccess(false)
    }
  }

  return (
    <div className="container">
      <div className="page-header">
        <div className="page-icon">➕</div>
        <h1>Add New Internship</h1>
      </div>
      {message && (
        <div className={isSuccess ? 'success-message' : 'error-message'}>
          {isSuccess ? '✓' : '✕'} {message}
        </div>
      )}
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-row">
          <div className="form-group">
            <label>Company Name</label>
            <input
              type="text"
              name="company"
              placeholder="e.g. Google, Microsoft"
              value={formData.company}
              onChange={handleChange}
              className={errors.company ? 'input-error' : ''}
              maxLength={100}
            />
            {errors.company && <span className="field-error">{errors.company}</span>}
          </div>
          <div className="form-group">
            <label>Role / Position</label>
            <input
              type="text"
              name="role"
              placeholder="e.g. Software Engineer Intern"
              value={formData.role}
              onChange={handleChange}
              className={errors.role ? 'input-error' : ''}
              maxLength={100}
            />
            {errors.role && <span className="field-error">{errors.role}</span>}
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Duration</label>
            <input
              type="text"
              name="duration"
              placeholder="e.g. 3 months, 6 weeks"
              value={formData.duration}
              onChange={handleChange}
              className={errors.duration ? 'input-error' : ''}
            />
            {errors.duration && <span className="field-error">{errors.duration}</span>}
          </div>
          <div className="form-group">
            <label>Stipend (₹)</label>
            <input
              type="number"
              name="stipend"
              placeholder="e.g. 25000"
              value={formData.stipend}
              onChange={handleChange}
              className={errors.stipend ? 'input-error' : ''}
              min={0}
              max={10000000}
            />
            {errors.stipend && <span className="field-error">{errors.stipend}</span>}
          </div>
        </div>
        <button type="submit">Add Internship</button>
      </form>
    </div>
  )
}

export default AddInternship
