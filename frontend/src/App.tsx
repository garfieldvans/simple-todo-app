import { useState, useEffect } from 'react'
import './App.css'
import { apiFetch } from './api/fetch.ts'
import { TableComponent } from './snippets/table-component'
import { PopupSmall } from './snippets/popup-small'
import { FormBuilder, type FieldConfig } from './snippets/FormBuilder'
import { colors } from './assets/colors'
import { icons } from './assets/icons'
import { TODO_FORM_FIELDS } from './templates/todo-data-template'

interface TodoItem {
  _id: string
  title: string
  description: string
  status: 'pending' | 'completed' | 'in-progress' | string
  priority: 'low' | 'medium' | 'high' | string
  completed?: boolean
}

interface FormData extends Record<string, string | boolean | undefined> {
  title: string
  description: string
  status: string
  priority: string
  completed?: boolean | undefined
}

function App() {
  const [apiData, setApiData] = useState<TodoItem[]>([])
  const [tableData, setTableData] = useState<TodoItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)

  const [editingId, setEditingId] = useState<string | null>(null)
  const [initialData, setInitialData] = useState<FormData | null>(null)

  const [formData, setFormData] = useState<FormData>({
    title: '',
    description: '',
    status: 'pending',
    priority: 'low'
  })

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const response = await apiFetch.get('/todos')
        const data = (response as any).data || response || []
        setApiData(data)
        setTableData(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch data')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const handleFormChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      status: 'pending',
      priority: 'low',
      completed: false
    })
    setEditingId(null)
    setInitialData(null)
  }

  const handleAddTask = async () => {
    try {
      const response = await apiFetch.post('/todos', formData)
      const newItem = (response as any).data || response

      setApiData(prev => [...prev, newItem])
      setTableData(prev => [...prev, newItem])

      setShowAddModal(false)
      resetForm()
    } catch (err) {
      alert('Failed to add task')
    }
  }

  const handleUpdateTask = async () => {
    if (!editingId) return

    try {
      if (formData.status === 'completed') {
        formData.completed = true;
        console.log(formData)
      }
      await apiFetch.put(`/todos/${editingId}`, formData)

      const updatedData = apiData.map(item =>
        item._id === editingId ? { ...item, ...formData } : item
      )

      setApiData(updatedData)
      setTableData(updatedData)

      setShowEditModal(false)
      resetForm()
    } catch (err) {
      alert('Failed to update task')
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await apiFetch.delete(`/todos/${id}`)
      const newData = apiData.filter(item => item._id !== id)
      setApiData(newData)
      setTableData(newData)
    } catch {
      alert('Failed to delete item')
    }
  }

  const openEditModal = (item: TodoItem) => {
    const data = {
      title: item.title,
      description: item.description,
      status: item.status,
      priority: item.priority,
      completed: item.completed
    }

    setFormData(data)
    setInitialData(data)
    setEditingId(item._id)
    setShowEditModal(true)
  }

  if (loading) return <div style={{ padding: 20 }}>Loading...</div>
  if (error) return <div style={{ padding: 20, color: 'red' }}>{error}</div>

  return (
    <div style={{ padding: '10px' }}>
      <PopupSmall
        isOpen={showAddModal || showEditModal}
        onClose={() => {
          setShowAddModal(false)
          setShowEditModal(false)
          resetForm()
        }}
        title={showEditModal ? "Edit Task" : "Add New Task"}
      >
        <FormBuilder
          fields={Object.values(TODO_FORM_FIELDS) as FieldConfig[]}
          formData={formData}
          initialData={initialData || undefined}
          isEdit={showEditModal}
          onFormChange={handleFormChange}
          onSubmit={showEditModal ? handleUpdateTask : handleAddTask}
          onCancel={() => {
            setShowAddModal(false)
            setShowEditModal(false)
            resetForm()
          }}
        />
      </PopupSmall>

      <div className='header-wrapper'>
        <h2 className='list-title'>My To Do List</h2>
        <button
          onClick={() => {
            resetForm()
            setShowAddModal(true)
          }}
          className='add-new-btn'
          style={{
            padding: '10px 16px',
            backgroundColor: '#059669',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            display: 'flex',
            gap: '8px',
            alignItems: 'center'
          }}
        >
          {icons.add} Add New Task
        </button>
      </div>

      <div className="search-wrapper">
        <input
          type="text"
          placeholder="Search tasks..."
          className="search-input"
          onChange={(e) => {
            const query = e.target.value.toLowerCase()
            const filtered = apiData.filter(item =>
              item.title.toLowerCase().includes(query) ||
              item.description.toLowerCase().includes(query) ||
              item.status.toLowerCase().includes(query) ||
              item.priority.toLowerCase().includes(query)
            )
            setTableData(filtered)
          }}
        />

        {/* filter by */}
        <div className="filter-by">
          <div className="filter-icon">
            {icons.sort}
          </div>
          <select
            id='filter-status'
            onChange={(e) => {
              const value = e.target.value
              if (value === 'all') {
                setTableData(apiData)
              } else {
                const filtered = apiData.filter(item => item.status === value)
                setTableData(filtered)
              }
            }}
            className="filter-select"
          >
            <option className='filter-option' value="all">Status</option>
            <option className='filter-option' value="pending">Pending</option>
            <option className='filter-option' value="in-progress">In Progress</option>
            <option className='filter-option' value="completed">Completed</option>
          </select>
        </div>
      </div>

      <TableComponent
        data={tableData}
        columns={[
          { header: 'Title', accessor: 'title' },
          { header: 'Description', accessor: 'description' },
          { header: 'Status', accessor: 'status' },
          { header: 'Priority', accessor: 'priority' }
        ]}
        actions={[
          {
            label: 'Delete',
            key: 'delete',
            icon: icons.delete,
            bgColor: colors.status.pending,
            hoverColor: colors.priority.high,
            onClick: (row) => {
              if (confirm(`Delete "${row.title}"?`)) {
                handleDelete(row._id)
              }
            }
          },
          {
            label: 'Edit',
            key: 'edit',
            icon: icons.edit,
            bgColor: '#f59e0b',
            hoverColor: colors.priority.medium,
            onClick: (row) => openEditModal(row)
          }
        ]}
      />
    </div>
  )
}


export default App
