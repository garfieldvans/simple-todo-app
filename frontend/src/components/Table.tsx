import { colors } from '../assets/colors'

interface Column {
  header: string
  accessor: string
  render?: (value: any, row: any) => React.ReactNode
  width?: string
}

interface TableProps {
  data: any[]
  columns: Column[]
  loading?: boolean
  error?: string
  onRowAction?: (action: string, rowData: any) => void
  actions?: Array<{
    label: string
    key: string
    icon?: React.ReactNode
    bgColor?: string
    hoverColor?: string
    onClick: (rowData: any) => void
  }>
}

export const Table: React.FC<TableProps> = ({
  data,
  columns,
  loading = false,
  error = null,
  actions = []
}) => {
  if (loading) {
    return (
      <div style={{ padding: '20px', textAlign: 'center', color: colors.neutral.textSecondary }}>
        <p>Loading data...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div style={{
        padding: '16px',
        backgroundColor: '#fee2e2',
        border: `1px solid ${colors.status.pending}`,
        borderRadius: '6px',
        color: '#991b1b'
      }}>
        <strong>Error:</strong> {error}
      </div>
    )
  }

  if (!data || data.length === 0) {
    return (
      <p style={{ textAlign: 'center', color: colors.neutral.textSecondary, padding: '20px' }}>
        No data available
      </p>
    )
  }

  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{
        width: '100%',
        borderCollapse: 'collapse',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        borderRadius: '8px',
        overflow: 'hidden'
      }}>
        <thead>
          <tr style={{ backgroundColor: '#f3f4f6', borderBottom: `2px solid ${colors.neutral.border}` }}>
            <th style={{ padding: '12px', width: '40px' }}>#</th>
            {columns.map((column) => (
              <th
                key={column.accessor}
                style={{
                  padding: '12px',
                  textAlign: 'left',
                  fontWeight: 'bold',
                  color: colors.neutral.text,
                  fontSize: '14px',
                  width: column.width
                }}
              >
                {column.header}
              </th>
            ))}
            {actions.length > 0 && (
              <th style={{
                padding: '12px',
                textAlign: 'left',
                fontWeight: 'bold',
                color: colors.neutral.text,
                fontSize: '14px'
              }}>
                Actions
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr
              key={index}
              style={{
                borderBottom: `1px solid ${colors.neutral.border}`,
                backgroundColor: index % 2 === 0 ? '#ffffff' : colors.neutral.light
              }}
            >
                <td style={{ padding: '12px', fontSize: '14px', color: colors.neutral.textSecondary }}>
                  {index + 1}
                </td>
              {columns.map((column) => (
                <td
                  key={column.accessor}
                  style={{
                    padding: '12px',
                    fontSize: '14px',
                    color: colors.neutral.text
                  }}
                >
                  {column.render ? column.render(row[column.accessor], row) : row[column.accessor]}
                </td>
              ))}
              {actions.length > 0 && (
                <td
                  style={{
                    padding: '12px',
                    fontSize: '14px',
                    display: 'flex',
                    gap: '8px'
                  }}
                >
                  {actions.map((action) => (
                    <button
                      key={action.key}
                      onClick={() => action.onClick(row)}
                      style={{
                        padding: '6px 12px',
                        backgroundColor: action.bgColor || '#0084ff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '12px',
                        fontWeight: 'bold',
                        transition: 'background-color 0.2s'
                      }}
                      onMouseEnter={(e) => {
                        (e.target as HTMLButtonElement).style.backgroundColor = action.hoverColor || '#0066cc'
                      }}
                      onMouseLeave={(e) => {
                        (e.target as HTMLButtonElement).style.backgroundColor = action.bgColor || '#0084ff'
                      }}
                    >
                      {action.icon} 
                    </button>
                  ))}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
