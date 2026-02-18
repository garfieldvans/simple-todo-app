export const TODO_FORM_FIELDS  = 
  {
    title: {
    name: 'title',
    label: 'Title',
    type: 'text',
    required: true,
    placeholder: 'Enter task title'
  },
  description: {
    name: 'description',
    label: 'Description',
    type: 'textarea',
    required: false,
    placeholder: 'Enter task description'
  },
  status:{
    name: 'status',
    label: 'Status',
    type: 'select',
    required: true,
    options: [
      { value: 'pending', label: 'Pending' },
      { value: 'in-progress', label: 'In Progress' },
      { value: 'completed', label: 'Completed' }
    ]
  },
  priority: {
    name: 'priority',
    label: 'Priority',
    type: 'select',
    required: true,
    options: [
      { value: 'low', label: 'Low' },
      { value: 'medium', label: 'Medium' },
      { value: 'high', label: 'High' }
    ]
  }
  } as const;

  export type TodoFormFields = typeof TODO_FORM_FIELDS;

