import type { CheckResult, Notification, NotificationFilters, UnreadCount } from '../types'
import { apiClient } from './client'

export const notificationsApi = {
  async list(filters?: NotificationFilters): Promise<Notification[]> {
    const { data } = await apiClient.get<Notification[]>('/notifications', { params: filters })
    return data
  },

  async unreadCount(): Promise<number> {
    const { data } = await apiClient.get<UnreadCount>('/notifications/unread-count')
    return data.count
  },

  async markRead(id: number): Promise<void> {
    await apiClient.post(`/notifications/${id}/read`)
  },

  async markAllRead(): Promise<void> {
    await apiClient.post('/notifications/read-all')
  },

  async check(): Promise<CheckResult> {
    const { data } = await apiClient.post<CheckResult>('/notifications/check')
    return data
  },
}
