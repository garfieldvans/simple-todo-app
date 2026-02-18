import { useState, type SVGProps } from 'react'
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
        icon?: React.SVGProps<SVGSVGElement> | React.ReactNode | any
        bgColor?: string
        hoverColor?: string
        onClick: (rowData: T) => void
    }>
    title?: string
}

export const TableComponent = <T extends {}>({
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

            <div style={{ borderLeft: `4px solid ${colors.priority.low}` }} className='total-item-wrapper'>
                <p className='total-todo-item'>
                    Total: <strong>{data.length} items</strong>
                </p>
            </div>

            <PopupSmall
                isOpen={isDetailOpen}
                onClose={() => setIsDetailOpen(false)}
                title="Detail View"
            >
                {selectedRow && (
                    <div className='todo-details'>
                        {(selectedRow as any).title && (
                            <div className="todo-header">
                                <h3 style={{ margin: 0 }}>{(selectedRow as any).title}</h3>
                            </div>
                        )}
                        {(selectedRow as any).description && (
                            <div className="todo-field">
                                <p className='field-title'>Description:</p>
                                <p className='field-content'>{(selectedRow as any).description}</p>
                            </div>
                        )}
                        {(selectedRow as any).status && (
                            <div className="todo-field">
                                <p className='field-title'>Status:</p>
                                <span className='field-status'>
                                    {(selectedRow as any).status}
                                    <div className={`status-icon ${(selectedRow as any).status}`}>
                                        {(selectedRow as any).status === 'pending' && icons.pending}
                                        {(selectedRow as any).status === 'completed' && icons.completed}
                                        {(selectedRow as any).status === 'in-progress' && icons.inprogress}
                                    </div>
                                </span>
                            </div>
                        )}
                        {(selectedRow as any).priority && (
                            <div className="todo-field">
                                <p className='field-title'>Priority:</p>
                                <span className='field-priority'>
                                    {(selectedRow as any).priority}
                                </span>
                            </div>
                        )}
                    </div>
                )}
            </PopupSmall>
        </div>
    )
}
