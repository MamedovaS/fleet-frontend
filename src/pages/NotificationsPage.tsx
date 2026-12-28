import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button, Card, EmptyState, ErrorState, Loader, PageHeader, StatusBadge, Tabs } from '../components'
import { useNotificationActions, useNotificationsList, useUnreadCount } from '../hooks/useNotifications'
import { useToast } from '../hooks/useToast'
import type { Notification } from '../types'
import { formatDate, formatDateTime } from '../utils/format'
import { notificationTypeLabels, severityLabels, severityTones } from '../utils/labels'

type Filter = 'unread' | 'all'

function entityLink(notification: Notification): string {
  return notification.entity_type === 'driver'
    ? `/drivers/${notification.entity_id}`
    : `/vehicles/${notification.entity_id}`
}

function NotificationItem({
  notification,
  onMarkRead,
  marking,
}: {
  notification: Notification
  onMarkRead: (id: number) => void
  marking: boolean
}) {
  return (
    <li className={`notification ${notification.is_read ? 'is-read' : ''} notification--${notification.severity}`}>
      <div className="notification__main">
        <div className="row">
          <StatusBadge value={notification.severity} labels={severityLabels} tones={severityTones} />
          <span className="text-muted" style={{ fontSize: 12 }}>
            {notificationTypeLabels[notification.type] ?? notification.type} · {formatDateTime(notification.created_at)}
          </span>
        </div>
        <div className="notification__title">{notification.title}</div>
        <div>{notification.message}</div>
        <div className="row" style={{ fontSize: 13 }}>
          {notification.due_date && <span className="text-muted">Термін: {formatDate(notification.due_date)}</span>}
          <Link to={entityLink(notification)}>
            {notification.entity_type === 'driver' ? 'Перейти до водія →' : 'Перейти до автомобіля →'}
          </Link>
        </div>
      </div>
      {!notification.is_read && (
        <Button variant="secondary" size="sm" loading={marking} onClick={() => onMarkRead(notification.id)}>
          Прочитано
        </Button>
      )}
    </li>
  )
}

export function NotificationsPage() {
  const [filter, setFilter] = useState<Filter>('unread')
  const list = useNotificationsList(filter === 'unread')
  const { data: unreadCount = 0 } = useUnreadCount()
  const { markRead, markAllRead, check } = useNotificationActions()
  const toast = useToast()

  const runCheck = () =>
    check.mutate(undefined, {
      onSuccess: (result) =>
        toast.success(result.created > 0 ? `Створено нових сповіщень: ${result.created}` : 'Нових сповіщень немає'),
    })

  return (
    <>
      <PageHeader
        title="Сповіщення"
        subtitle="Нагадування про ТО, страховки, посвідчення та медогляди"
        actions={
          <>
            <Button variant="secondary" onClick={runCheck} loading={check.isPending}>
              Перевірити зараз
            </Button>
            <Button
              onClick={() => markAllRead.mutate(undefined)}
              disabled={unreadCount === 0}
              loading={markAllRead.isPending}
            >
              Позначити всі прочитаними
            </Button>
          </>
        }
      />
      <Card flush>
        <Tabs
          active={filter}
          onChange={setFilter}
          tabs={[
            { key: 'unread', label: 'Непрочитані', count: unreadCount },
            { key: 'all', label: 'Усі' },
          ]}
        />
        {list.isLoading ? (
          <Loader />
        ) : list.error ? (
          <div className="card__body">
            <ErrorState error={list.error} />
          </div>
        ) : !list.data?.length ? (
          <EmptyState>{filter === 'unread' ? 'Непрочитаних сповіщень немає 🎉' : 'Сповіщень ще немає'}</EmptyState>
        ) : (
          <ul className="notification-list">
            {list.data.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
                onMarkRead={(id) => markRead.mutate(id)}
                marking={markRead.isPending && markRead.variables === notification.id}
              />
            ))}
          </ul>
        )}
      </Card>
    </>
  )
}
