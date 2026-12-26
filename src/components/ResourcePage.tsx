import type { ReactNode } from 'react'
import { getErrorMessage } from '../api/client'
import type { ResourceApi } from '../api/resource'
import type { QueryKeyRoot } from '../hooks/queryKeys'
import { useResourceList, useResourceMutations } from '../hooks/useCrud'
import { useCrudModal, usePendingItem } from '../hooks/useCrudModal'
import { Button } from './Button'
import { Card } from './Card'
import { ConfirmDialog } from './ConfirmDialog'
import { DataTable, type Column } from './DataTable'
import type { EntityFormProps } from './FormActions'
import { Modal } from './Modal'
import { PageHeader } from './PageHeader'
import { ErrorState } from './States'

interface Identifiable {
  id: number
}

export interface ResourcePermissions {
  create?: boolean
  edit?: boolean
  remove?: boolean
}

interface ResourcePageProps<T extends Identifiable, TCreate, TUpdate, TFilters> {
  title: string
  subtitle?: ReactNode
  queryKey: QueryKeyRoot
  api: ResourceApi<T, TCreate, TUpdate, TFilters>
  columns: Column<T>[]
  filters?: TFilters
  /** Filter controls rendered above the table. */
  toolbar?: ReactNode
  permissions?: ResourcePermissions
  /** Extra query roots to refresh after create/update/delete. */
  invalidate?: QueryKeyRoot[]
  entityName: { create: string; edit: string }
  /** Renders the create/edit form; payload type is shared for create and update. */
  renderForm?: (props: EntityFormProps<T, TCreate>) => ReactNode
  describeItem: (item: T) => string
  /** Additional per-row actions (e.g. status transitions). */
  rowActions?: (item: T) => ReactNode
  onRowClick?: (item: T) => void
  rowClassName?: (item: T) => string | undefined
  headerActions?: ReactNode
  modalSize?: 'md' | 'lg'
  emptyText?: string
}

/**
 * Generic list page: table + filters + create/edit modal + delete confirmation.
 * Encapsulates the CRUD workflow so each resource page only declares columns and a form.
 */
export function ResourcePage<T extends Identifiable, TCreate, TUpdate, TFilters>({
  title,
  subtitle,
  queryKey,
  api,
  columns,
  filters,
  toolbar,
  permissions = {},
  invalidate,
  entityName,
  renderForm,
  describeItem,
  rowActions,
  onRowClick,
  rowClassName,
  headerActions,
  modalSize = 'lg',
  emptyText,
}: ResourcePageProps<T, TCreate, TUpdate, TFilters>) {
  const list = useResourceList(queryKey, api, filters)
  const { create, update, remove } = useResourceMutations(queryKey, api, { invalidate })
  const modal = useCrudModal<T>()
  const pendingDelete = usePendingItem<T>()

  const canEdit = Boolean(permissions.edit && renderForm)
  const canRemove = Boolean(permissions.remove)
  const hasActions = canEdit || canRemove || Boolean(rowActions)

  const allColumns: Column<T>[] = !hasActions
    ? columns
    : [
      ...columns,
      {
        key: '__actions',
        header: '',
        className: 'text-right nowrap',
        render: (item) => (
          <div className="row" style={{ justifyContent: 'flex-end' }} onClick={(e) => e.stopPropagation()}>
            {rowActions?.(item)}
            {canEdit && (
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  update.reset()
                  modal.openEdit(item)
                }}
              >
                Редагувати
              </Button>
            )}
            {canRemove && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  remove.reset()
                  pendingDelete.open(item)
                }}
              >
                Видалити
              </Button>
            )}
          </div>
        ),
      },
    ]

  const activeMutation = modal.isEdit ? update : create

  const handleSubmit = (payload: TCreate) => {
    const onSuccess = () => modal.close()
    if (modal.editing) {
      update.mutate({ id: modal.editing.id, body: payload as unknown as TUpdate }, { onSuccess })
    } else {
      create.mutate(payload, { onSuccess })
    }
  }

  const handleDelete = () => {
    if (!pendingDelete.item) return
    remove.mutate(pendingDelete.item.id, { onSuccess: pendingDelete.close })
  }

  return (
    <>
      <PageHeader
        title={title}
        subtitle={subtitle}
        actions={
          <>
            {headerActions}
            {permissions.create && renderForm && (
              <Button
                onClick={() => {
                  create.reset()
                  modal.openCreate()
                }}
              >
                + {entityName.create}
              </Button>
            )}
          </>
        }
      />

      <Card flush>
        {toolbar && <div className="toolbar">{toolbar}</div>}
        {list.error ? (
          <div className="card__body">
            <ErrorState error={list.error} />
          </div>
        ) : (
          <DataTable
            columns={allColumns}
            rows={list.data}
            loading={list.isLoading}
            getRowKey={(item) => item.id}
            onRowClick={onRowClick}
            rowClassName={rowClassName}
            emptyText={emptyText}
          />
        )}
      </Card>

      {renderForm && (
        <Modal
          open={modal.isOpen}
          title={modal.isEdit ? entityName.edit : entityName.create}
          onClose={modal.close}
          size={modalSize}
        >
          {/* key forces a fresh form state for each opened item */}
          <div key={modal.editing?.id ?? 'new'}>
            {renderForm({
              initial: modal.editing,
              submitting: activeMutation.isPending,
              error: activeMutation.error ? getErrorMessage(activeMutation.error) : null,
              onSubmit: handleSubmit,
              onCancel: modal.close,
            })}
          </div>
        </Modal>
      )}

      <ConfirmDialog
        open={pendingDelete.item !== null}
        title="Видалення запису"
        message={
          pendingDelete.item ? (
            <>
              Видалити <strong>{describeItem(pendingDelete.item)}</strong>? Цю дію неможливо скасувати.
            </>
          ) : null
        }
        confirmLabel="Видалити"
        danger
        loading={remove.isPending}
        error={remove.error ? getErrorMessage(remove.error) : null}
        onConfirm={handleDelete}
        onCancel={pendingDelete.close}
      />
    </>
  )
}
