import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Card, DataTable, KpiCard, QueryBoundary, type Column } from '../../components'
import { useReport } from '../../hooks/useReport'
import { EXPENSE_CATEGORIES, type CostItem, type DateRange } from '../../types'
import { axisProps, vehicleTick, CHART_GRID_COLOR, CHART_SURFACE, expenseCategoryColors } from '../../utils/chartColors'
import { formatMoney } from '../../utils/format'
import { expenseCategoryLabels } from '../../utils/labels'

const moneyTooltip = (value: unknown, name: unknown) => [formatMoney(Number(value)), String(name)]

const columns: Column<CostItem>[] = [
  { key: 'vehicle', header: 'Автомобіль', render: (i) => i.vehicle },
  ...EXPENSE_CATEGORIES.map<Column<CostItem>>((category) => ({
    key: category,
    header: expenseCategoryLabels[category],
    numeric: true,
    render: (i) => formatMoney(i[category]),
  })),
  { key: 'total', header: 'Разом', numeric: true, render: (i) => <strong>{formatMoney(i.total)}</strong> },
  {
    key: 'per_km',
    header: 'Грн/км',
    numeric: true,
    render: (i) => (i.cost_per_km == null ? '—' : formatMoney(i.cost_per_km)),
  },
]

export function CostsReportView({ range }: { range: DateRange }) {
  const query = useReport('costs', range)

  return (
    <QueryBoundary {...query}>
      {(report) => {
        const pieData = EXPENSE_CATEGORIES.map((category) => ({
          category,
          name: expenseCategoryLabels[category],
          value: report.summary[category],
        })).filter((slice) => slice.value > 0)

        return (
          <div className="stack">
            <div className="kpi-grid">
              <KpiCard label="Загальні витрати" value={formatMoney(report.summary.total)} />
              {EXPENSE_CATEGORIES.map((category) => (
                <KpiCard
                  key={category}
                  label={expenseCategoryLabels[category]}
                  value={formatMoney(report.summary[category])}
                />
              ))}
            </div>

            <div className="grid-2">
              <Card title="Витрати по автомобілях за категоріями">
                <div className="chart-box chart-box--tall">
                  <ResponsiveContainer>
                    <BarChart data={report.items} margin={{ top: 8, right: 8, left: 8, bottom: 0 }}>
                      <CartesianGrid stroke={CHART_GRID_COLOR} vertical={false} />
                      <XAxis dataKey="vehicle" {...axisProps} interval={0} tickFormatter={vehicleTick} />
                      <YAxis {...axisProps} tickFormatter={(v: number) => `${Math.round(v / 1000)} тис.`} />
                      <Tooltip cursor={{ fill: 'rgba(42, 120, 214, 0.06)' }} formatter={moneyTooltip} />
                      <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                      {EXPENSE_CATEGORIES.map((category, index) => (
                        <Bar
                          key={category}
                          dataKey={category}
                          name={expenseCategoryLabels[category]}
                          stackId="costs"
                          fill={expenseCategoryColors[category]}
                          stroke={CHART_SURFACE}
                          strokeWidth={2}
                          maxBarSize={48}
                          radius={index === EXPENSE_CATEGORIES.length - 1 ? [4, 4, 0, 0] : undefined}
                        />
                      ))}
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </Card>

              <Card title="Структура витрат">
                <div className="chart-box chart-box--tall">
                  <ResponsiveContainer>
                    <PieChart>
                      <Pie
                        data={pieData}
                        dataKey="value"
                        nameKey="name"
                        innerRadius="55%"
                        outerRadius="80%"
                        paddingAngle={1}
                        stroke={CHART_SURFACE}
                        strokeWidth={2}
                      >
                        {pieData.map((slice) => (
                          <Cell key={slice.category} fill={expenseCategoryColors[slice.category]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={moneyTooltip} />
                      <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </div>

            <Card title="Деталізація витрат" flush>
              <DataTable
                columns={columns}
                rows={report.items}
                getRowKey={(i) => i.vehicle_id}
                emptyText="За обраний період витрат немає"
                footer={
                  <tr>
                    <td>Разом</td>
                    {EXPENSE_CATEGORIES.map((category) => (
                      <td key={category} className="num">
                        {formatMoney(report.summary[category])}
                      </td>
                    ))}
                    <td className="num">{formatMoney(report.summary.total)}</td>
                    <td />
                  </tr>
                }
              />
            </Card>
          </div>
        )
      }}
    </QueryBoundary>
  )
}
