import { useState, useEffect } from 'react'
import axios from 'axios'

function ManageInternships() {
  const [internships, setInternships] = useState([])
  const [editId, setEditId] = useState(null)
  const [editData, setEditData] = useState({})

  const fetchInternships = async () => {
    const res = await axios.get('http://localhost:5001/api/internships')
    setInternships(res.data)
  }

  useEffect(() => {
    fetchInternships()
  }, [])

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this internship?')) {
      await axios.delete(`http://localhost:5001/api/internships/${id}`)
      fetchInternships()
    }
  }

  const handleEdit = (internship) => {
    setEditId(internship._id)
    setEditData(internship)
  }

  const handleUpdate = async () => {
    await axios.put(`http://localhost:5001/api/internships/${editId}`, editData)
    setEditId(null)
    fetchInternships()
  }

  const handleEditChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value })
  }

  const totalStipend = internships.reduce((sum, item) => sum + Number(item.stipend), 0)

  return (
    <div className="container">
      <div className="page-header">
        <div className="page-icon">📋</div>
        <h1>Manage Internships</h1>
      </div>

      {internships.length > 0 && (
        <div className="stats-bar">
          <div className="stat-card">
            <h3>{internships.length}</h3>
            <p>Total Internships</p>
          </div>
          <div className="stat-card">
            <h3>₹{totalStipend.toLocaleString()}</h3>
            <p>Total Stipend Value</p>
          </div>
        </div>
      )}

      {internships.length > 0 ? (
        <table>
          <thead>
            <tr>
              <th>Company</th>
              <th>Role</th>
              <th>Duration</th>
              <th>Stipend</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {internships.map((item) => (
              <tr key={item._id} className={editId === item._id ? 'edit-row' : ''}>
                {editId === item._id ? (
                  <>
                    <td><input name="company" value={editData.company} onChange={handleEditChange} /></td>
                    <td><input name="role" value={editData.role} onChange={handleEditChange} /></td>
                    <td><input name="duration" value={editData.duration} onChange={handleEditChange} /></td>
                    <td><input name="stipend" type="number" value={editData.stipend} onChange={handleEditChange} /></td>
                    <td className="actions">
                      <button className="btn-save" onClick={handleUpdate}>Save</button>
                      <button className="btn-cancel" onClick={() => setEditId(null)}>Cancel</button>
                    </td>
                  </>
                ) : (
                  <>
                    <td><strong>{item.company}</strong></td>
                    <td>{item.role}</td>
                    <td>{item.duration}</td>
                    <td className="stipend">₹{Number(item.stipend).toLocaleString()}</td>
                    <td className="actions">
                      <button className="btn-edit" onClick={() => handleEdit(item)}>Edit</button>
                      <button className="btn-delete" onClick={() => handleDelete(item._id)}>Delete</button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon">📭</div>
          <p>No internships found</p>
          <small>Add some from the Add Internship page to get started.</small>
        </div>
      )}
    </div>
  )
}

export default ManageInternships
