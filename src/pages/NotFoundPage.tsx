import { Link } from 'react-router-dom'
import { Card, EmptyState } from '../components'

export function NotFoundPage() {
  return (
    <Card>
      <EmptyState>
        <h2>Сторінку не знайдено</h2>
        <p style={{ marginTop: 8 }}>
          <Link to="/">Повернутися на головну</Link>
        </p>
      </EmptyState>
    </Card>
  )
}
