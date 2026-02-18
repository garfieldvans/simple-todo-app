import { useState } from 'react'
import { colors } from '../assets/colors'
import { PopupSmall } from './popup-small'
import { Table } from '../components/Table'
import { icons } from '../assets/icons'

interface TableComponentProps<T> {
    data: T[]
    addSearch?: boolean
    columns: Array<{
        header: string
        accessor: string
        render?: (value: any, row: T) => React.ReactNode
        width?: string
    }>
    actions?: Array<{
        label: string
        key: string
        icon?: React.SVGProps<SVGSVGElement>
        bgColor?: string
        hoverColor?: string
        onClick: (rowData: T) => void
    }>
    title?: string
}

export const TableComponent = <T extends { id: number }>({
    data,
    columns,
    actions = [],
}: TableComponentProps<T>) => {
    const [isDetailOpen, setIsDetailOpen] = useState(false)
    const [selectedRow, setSelectedRow] = useState<T | null>(null)

    const handleOpenDetail = (row: T) => {
        setSelectedRow(row)
        setIsDetailOpen(true)
    }

    return (
        <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
            <Table
                data={data}
                columns={columns}
                actions={[
                    {
                        label: 'View',
                        key: 'view',
                        icon: icons.view,
                        bgColor: '#0084ff',
                        hoverColor: '#0066cc',
                        onClick: handleOpenDetail
                    },
                    ...actions,
                ]}
            />

            <div style={{
                marginTop: '20px',
                padding: '10px',
                backgroundColor: '#f0fdf4',
                borderLeft: `4px solid ${colors.priority.low}`,
                borderRadius: '4px'
            }}>
                <p style={{ margin: 0, color: '#166534', fontSize: '14px' }}>
                    Total: <strong>{data.length} items</strong>
                </p>
            </div>

            <PopupSmall
                isOpen={isDetailOpen}
                onClose={() => setIsDetailOpen(false)}
                title="Item Details"
            >
                {selectedRow && (
                    <div>
                        {Object.entries(selectedRow).map(([key, value]) => (
                            <div key={key} style={{ marginBottom: '16px' }}>
                                <p style={{ marginTop: 0, marginBottom: '4px', fontWeight: 'bold', color: colors.neutral.dark }}>
                                    {key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}
                                </p>
                                <p style={{ margin: 0, color: colors.neutral.text }}>
                                    {typeof value === 'object' ? JSON.stringify(value) : String(value)}
                                   </p>
                            </div>
                        ))}
                    </div>
                )}
            </PopupSmall>
        </div>
    )
}
