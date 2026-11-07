import type { ReactNode } from 'react'
import { EmptyState, Loader } from './States'

export interface Column<T> {
  key: string
  header: ReactNode
  render: (row: T) => ReactNode
  /** Right-aligned numeric column. */
  numeric?: boolean
  className?: string
}

interface DataTableProps<T> {
  columns: Column<T>[]
  rows: T[] | undefined
  getRowKey: (row: T) => string | number
  loading?: boolean
  emptyText?: string
  onRowClick?: (row: T) => void
  rowClassName?: (row: T) => string | undefined
  footer?: ReactNode
}

/** Generic, column-config driven table used across all list pages. */
export function DataTable<T>({
  columns,
  rows,
  getRowKey,
  loading = false,
  emptyText = 'Записів не знайдено',
  onRowClick,
  rowClassName,
  footer,
}: DataTableProps<T>) {
  if (loading && !rows) return <Loader />
  if (!rows || rows.length === 0) return <EmptyState>{emptyText}</EmptyState>

  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key} className={column.numeric ? 'num' : column.className}>
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const classes = [onRowClick ? 'is-clickable' : '', rowClassName?.(row) ?? '']
              .filter(Boolean)
              .join(' ')
            return (
              <tr
                key={getRowKey(row)}
                className={classes || undefined}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
              >
                {columns.map((column) => (
                  <td key={column.key} className={column.numeric ? 'num' : column.className}>
                    {column.render(row)}
                  </td>
                ))}
              </tr>
            )
          })}
        </tbody>
        {footer && <tfoot>{footer}</tfoot>}
      </table>
    </div>
  )
}
