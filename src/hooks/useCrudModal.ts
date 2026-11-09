import { useCallback, useState } from 'react'

type ModalState<T> = { mode: 'closed' } | { mode: 'create' } | { mode: 'edit'; item: T }

/** Keeps track of a create/edit modal and the item being edited. */
export function useCrudModal<T>() {
  const [state, setState] = useState<ModalState<T>>({ mode: 'closed' })

  const openCreate = useCallback(() => setState({ mode: 'create' }), [])
  const openEdit = useCallback((item: T) => setState({ mode: 'edit', item }), [])
  const close = useCallback(() => setState({ mode: 'closed' }), [])

  return {
    isOpen: state.mode !== 'closed',
    isEdit: state.mode === 'edit',
    editing: state.mode === 'edit' ? state.item : undefined,
    openCreate,
    openEdit,
    close,
  }
}

/** Holds an item awaiting confirmation (e.g. deletion or a status transition). */
export function usePendingItem<T>() {
  const [item, setItem] = useState<T | null>(null)
  return { item, open: setItem, close: useCallback(() => setItem(null), []) }
}
