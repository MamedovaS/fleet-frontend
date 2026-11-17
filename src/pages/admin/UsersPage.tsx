import { usersApi } from '../../api/users'
import { Badge, ResourcePage, type Column } from '../../components'
import { UserForm } from '../../forms/UserForm'
import { queryKeys } from '../../hooks/queryKeys'
import { useAuth } from '../../hooks/useAuth'
import type { User } from '../../types'
import { userRoleLabels } from '../../utils/labels'

const columns: Column<User>[] = [
  { key: 'username', header: 'Логін', render: (u) => <strong>{u.username}</strong> },
  { key: 'full_name', header: 'ПІБ', render: (u) => u.full_name },
  {
    key: 'role',
    header: 'Роль',
    render: (u) => <Badge tone={u.role === 'admin' ? 'primary' : 'info'}>{userRoleLabels[u.role]}</Badge>,
  },
  {
    key: 'active',
    header: 'Стан',
    render: (u) => (u.is_active ? <Badge tone="success">Активний</Badge> : <Badge tone="neutral">Заблокований</Badge>),
  },
]

export function UsersPage() {
  const { user: currentUser } = useAuth()

  return (
    <ResourcePage
      title="Користувачі"
      subtitle="Облікові записи адміністраторів і диспетчерів"
      queryKey={queryKeys.users}
      api={usersApi}
      columns={columns}
      permissions={{ create: true, edit: true, remove: true }}
      entityName={{ create: 'Додати користувача', edit: 'Редагування користувача' }}
      renderForm={(props) => <UserForm {...props} />}
      describeItem={(u) =>
        u.id === currentUser?.id ? `${u.username} (це ваш власний обліковий запис!)` : `${u.username} — ${u.full_name}`
      }
      modalSize="md"
    />
  )
}
