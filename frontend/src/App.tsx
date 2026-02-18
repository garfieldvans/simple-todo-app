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
  status: 'pending' | 'completed' | 'in-progress'
  priority: 'low' | 'medium' | 'high'
}

interface FormData extends Record<string, string> {
  title: string
  description: string
  status: string
  priority: string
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

  const handleFormChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      status: 'pending',
      priority: 'low'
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
      priority: item.priority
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

      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
        <h2>Todo List</h2>
        <button
          onClick={() => {
            resetForm()
            setShowAddModal(true)
          }}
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
