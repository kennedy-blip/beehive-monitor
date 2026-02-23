import { useState } from 'react';
import {
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ComposedChart,
} from 'recharts';
import {
  Scale,
  Activity,
  Droplets,
  Crown,
  Calendar,
  Thermometer,
  CloudSun,
  Bell,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  CheckCircle,
  Info,
  AlertTriangle,
  Sun,
  Cloud,
  CloudRain,
  Users,
} from 'lucide-react';
import {
  hiveData,
  queenStatus,
  honeyProduction,
  beeActivityData,
  weightHistory,
  seasonalPatterns,
  recentAlerts,
  weatherForecast,
} from './data/sampleData';
import { cn } from './utils/cn';

// Card Component
function Card({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'rounded-2xl bg-white p-6 shadow-sm border border-amber-100/50',
        className
      )}
    >
      {children}
    </div>
  );
}

// Stat Card Component
function StatCard({
  icon: Icon,
  title,
  value,
  unit,
  trend,
  trendValue,
  color = 'amber',
}: {
  icon: React.ElementType;
  title: string;
  value: string | number;
  unit?: string;
  trend?: 'up' | 'down';
  trendValue?: string;
  color?: 'amber' | 'green' | 'blue' | 'purple';
}) {
  const colorClasses = {
    amber: 'bg-amber-100 text-amber-600',
    green: 'bg-green-100 text-green-600',
    blue: 'bg-blue-100 text-blue-600',
    purple: 'bg-purple-100 text-purple-600',
  };

  return (
    <Card>
      <div className="flex items-start justify-between">
        <div className={cn('p-3 rounded-xl', colorClasses[color])}>
          <Icon className="w-6 h-6" />
        </div>
        {trend && (
          <div
            className={cn(
              'flex items-center gap-1 text-sm font-medium',
              trend === 'up' ? 'text-green-600' : 'text-red-600'
            )}
          >
            {trend === 'up' ? (
              <TrendingUp className="w-4 h-4" />
            ) : (
              <TrendingDown className="w-4 h-4" />
            )}
            {trendValue}
          </div>
        )}
      </div>
      <div className="mt-4">
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-2xl font-bold text-gray-800 mt-1">
          {value}
          {unit && <span className="text-lg font-normal text-gray-500 ml-1">{unit}</span>}
        </p>
      </div>
    </Card>
  );
}

// Alert Item Component
function AlertItem({
  type,
  message,
  time,
}: {
  type: string;
  message: string;
  time: string;
}) {
  const icons = {
    info: Info,
    success: CheckCircle,
    warning: AlertTriangle,
    error: AlertCircle,
  };
  const colors = {
    info: 'text-blue-500 bg-blue-50',
    success: 'text-green-500 bg-green-50',
    warning: 'text-amber-500 bg-amber-50',
    error: 'text-red-500 bg-red-50',
  };

  const Icon = icons[type as keyof typeof icons] || Info;
  const colorClass = colors[type as keyof typeof colors] || colors.info;

  return (
    <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
      <div className={cn('p-2 rounded-lg', colorClass)}>
        <Icon className="w-4 h-4" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-gray-700">{message}</p>
        <p className="text-xs text-gray-400 mt-1">{time}</p>
      </div>
    </div>
  );
}

// Weather Icon Component
function WeatherIcon({ condition }: { condition: string }) {
  switch (condition) {
    case 'Sunny':
      return <Sun className="w-6 h-6 text-amber-500" />;
    case 'Partly Cloudy':
      return <CloudSun className="w-6 h-6 text-gray-500" />;
    case 'Cloudy':
      return <Cloud className="w-6 h-6 text-gray-400" />;
    case 'Rain':
      return <CloudRain className="w-6 h-6 text-blue-500" />;
    default:
      return <Sun className="w-6 h-6 text-amber-500" />;
  }
}

export function App() {
  const [activeTab, setActiveTab] = useState<'overview' | 'activity' | 'production'>('overview');

  const progressPercentage = (honeyProduction.yearToDate / honeyProduction.target) * 100;
  const weightProgressPercentage = (hiveData.currentWeight / hiveData.targetWeight) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-amber-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-500 rounded-xl">
                <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L13.09 8.26L19 7L14.74 11.26L21 12L14.74 12.74L19 17L13.09 15.74L12 22L10.91 15.74L5 17L9.26 12.74L3 12L9.26 11.26L5 7L10.91 8.26L12 2Z" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">BeeHive Monitor</h1>
                <p className="text-sm text-gray-500">{hiveData.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-2 text-sm text-gray-500">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                Live Monitoring
              </div>
              <button className="relative p-2 text-gray-500 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard
            icon={Scale}
            title="Hive Weight"
            value={hiveData.currentWeight}
            unit="kg"
            trend="up"
            trendValue="+2.3kg"
            color="amber"
          />
          <StatCard
            icon={Thermometer}
            title="Internal Temp"
            value={hiveData.temperature}
            unit="°C"
            color="green"
          />
          <StatCard
            icon={Users}
            title="Bee Population"
            value={(hiveData.beePopulation / 1000).toFixed(0) + 'k'}
            trend="up"
            trendValue="+5%"
            color="blue"
          />
          <StatCard
            icon={Droplets}
            title="Honey This Month"
            value={honeyProduction.currentMonth}
            unit="kg"
            trend="up"
            trendValue="+22%"
            color="purple"
          />
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {[
            { key: 'overview', label: 'Overview' },
            { key: 'activity', label: 'Bee Activity' },
            { key: 'production', label: 'Production' },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as typeof activeTab)}
              className={cn(
                'px-4 py-2 rounded-lg font-medium text-sm transition-all whitespace-nowrap',
                activeTab === tab.key
                  ? 'bg-amber-500 text-white shadow-lg shadow-amber-200'
                  : 'bg-white text-gray-600 hover:bg-amber-50'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Dashboard Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Charts Area */}
          <div className="lg:col-span-2 space-y-6">
            {activeTab === 'overview' && (
              <>
                {/* Weight History Chart */}
                <Card>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="font-semibold text-gray-800">Hive Weight Trend</h3>
                      <p className="text-sm text-gray-500">Last 30 days</p>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 bg-green-50 text-green-600 rounded-full text-sm font-medium">
                      <TrendingUp className="w-4 h-4" />
                      +8.9%
                    </div>
                  </div>
                  <ResponsiveContainer width="100%" height={280}>
                    <AreaChart data={weightHistory}>
                      <defs>
                        <linearGradient id="weightGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="#9ca3af" />
                      <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" domain={['dataMin - 2', 'dataMax + 2']} />
                      <Tooltip
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        formatter={(value) => [`${value} kg`, 'Weight']}
                      />
                      <Area
                        type="monotone"
                        dataKey="weight"
                        stroke="#f59e0b"
                        strokeWidth={3}
                        fill="url(#weightGradient)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </Card>

                {/* Seasonal Patterns */}
                <Card>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="font-semibold text-gray-800">Seasonal Patterns</h3>
                      <p className="text-sm text-gray-500">Activity & Production throughout the year</p>
                    </div>
                    <Calendar className="w-5 h-5 text-gray-400" />
                  </div>
                  <ResponsiveContainer width="100%" height={280}>
                    <ComposedChart data={seasonalPatterns}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#9ca3af" />
                      <YAxis yAxisId="left" tick={{ fontSize: 12 }} stroke="#9ca3af" />
                      <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12 }} stroke="#9ca3af" />
                      <Tooltip
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      />
                      <Legend />
                      <Bar yAxisId="left" dataKey="production" fill="#f59e0b" name="Production (kg)" radius={[4, 4, 0, 0]} />
                      <Line
                        yAxisId="right"
                        type="monotone"
                        dataKey="activity"
                        stroke="#3b82f6"
                        strokeWidth={2}
                        name="Activity %"
                        dot={{ fill: '#3b82f6' }}
                      />
                    </ComposedChart>
                  </ResponsiveContainer>
                </Card>
              </>
            )}

            {activeTab === 'activity' && (
              <>
                {/* Bee Activity Chart */}
                <Card>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="font-semibold text-gray-800">Daily Bee Activity</h3>
                      <p className="text-sm text-gray-500">Flights per hour by time of day</p>
                    </div>
                    <Activity className="w-5 h-5 text-gray-400" />
                  </div>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={beeActivityData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="#9ca3af" />
                      <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" />
                      <Tooltip
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      />
                      <Legend />
                      <Bar dataKey="morning" fill="#fbbf24" name="Morning" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="afternoon" fill="#f59e0b" name="Afternoon" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="evening" fill="#d97706" name="Evening" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </Card>

                {/* Population Trend */}
                <Card>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="font-semibold text-gray-800">Population Through Seasons</h3>
                      <p className="text-sm text-gray-500">Estimated bee count by month</p>
                    </div>
                    <Users className="w-5 h-5 text-gray-400" />
                  </div>
                  <ResponsiveContainer width="100%" height={280}>
                    <AreaChart data={seasonalPatterns}>
                      <defs>
                        <linearGradient id="popGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#9ca3af" />
                      <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" tickFormatter={(v) => `${v/1000}k`} />
                      <Tooltip
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        formatter={(value) => [`${(Number(value)/1000).toFixed(0)}k bees`, 'Population']}
                      />
                      <Area
                        type="monotone"
                        dataKey="population"
                        stroke="#3b82f6"
                        strokeWidth={2}
                        fill="url(#popGradient)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </Card>
              </>
            )}

            {activeTab === 'production' && (
              <>
                {/* Honey Production Chart */}
                <Card>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="font-semibold text-gray-800">Monthly Honey Production</h3>
                      <p className="text-sm text-gray-500">Production in kg by month</p>
                    </div>
                    <Droplets className="w-5 h-5 text-gray-400" />
                  </div>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={seasonalPatterns}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#9ca3af" />
                      <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" />
                      <Tooltip
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        formatter={(value) => [`${value} kg`, 'Production']}
                      />
                      <Bar dataKey="production" fill="#f59e0b" name="Production (kg)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </Card>

                {/* Production Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Card className="text-center">
                    <div className="text-3xl font-bold text-amber-600">{honeyProduction.currentMonth} kg</div>
                    <div className="text-sm text-gray-500 mt-1">This Month</div>
                    <div className="flex items-center justify-center gap-1 text-green-600 text-sm mt-2">
                      <TrendingUp className="w-4 h-4" />
                      +22% vs last month
                    </div>
                  </Card>
                  <Card className="text-center">
                    <div className="text-3xl font-bold text-amber-600">{honeyProduction.yearToDate} kg</div>
                    <div className="text-sm text-gray-500 mt-1">Year to Date</div>
                    <div className="text-sm text-gray-400 mt-2">Target: {honeyProduction.target} kg</div>
                  </Card>
                  <Card className="text-center">
                    <div className="text-3xl font-bold text-green-600">{honeyProduction.quality}</div>
                    <div className="text-sm text-gray-500 mt-1">Honey Quality</div>
                    <div className="flex justify-center mt-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <svg key={star} className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20">
                          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                        </svg>
                      ))}
                    </div>
                  </Card>
                </div>
              </>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Queen Status */}
            <Card>
              <div className="flex items-center gap-2 mb-4">
                <Crown className="w-5 h-5 text-amber-500" />
                <h3 className="font-semibold text-gray-800">Queen Status</h3>
              </div>
              <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl mb-4">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center">
                  <Crown className="w-8 h-8 text-amber-600" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                    <span className="font-medium text-green-700">Present & Healthy</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">Last seen: {queenStatus.lastSpotted}</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Age</span>
                  <span className="font-medium text-gray-700">{queenStatus.age} months</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Laying Rate</span>
                  <span className="font-medium text-gray-700">{queenStatus.layingRate} eggs/day</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Health Status</span>
                  <span className="font-medium text-green-600">{queenStatus.health}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Mark Color</span>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 bg-yellow-400 rounded-full border border-yellow-500"></span>
                    <span className="font-medium text-gray-700">{queenStatus.markedColor}</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Progress Indicators */}
            <Card>
              <h3 className="font-semibold text-gray-800 mb-4">Goals Progress</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Honey Production Target</span>
                    <span className="font-medium text-amber-600">{progressPercentage.toFixed(0)}%</span>
                  </div>
                  <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-amber-400 to-amber-500 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(progressPercentage, 100)}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-1">{honeyProduction.yearToDate} / {honeyProduction.target} kg</p>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Target Hive Weight</span>
                    <span className="font-medium text-blue-600">{weightProgressPercentage.toFixed(0)}%</span>
                  </div>
                  <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-400 to-blue-500 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(weightProgressPercentage, 100)}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-1">{hiveData.currentWeight} / {hiveData.targetWeight} kg</p>
                </div>
              </div>
            </Card>

            {/* Weather Forecast */}
            <Card>
              <div className="flex items-center gap-2 mb-4">
                <CloudSun className="w-5 h-5 text-blue-500" />
                <h3 className="font-semibold text-gray-800">Foraging Forecast</h3>
              </div>
              <div className="space-y-3">
                {weatherForecast.map((day, idx) => (
                  <div
                    key={idx}
                    className={cn(
                      'flex items-center justify-between p-3 rounded-lg',
                      day.suitable ? 'bg-green-50' : 'bg-red-50'
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <WeatherIcon condition={day.condition} />
                      <div>
                        <p className="font-medium text-gray-700">{day.day}</p>
                        <p className="text-xs text-gray-500">{day.condition}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-gray-700">{day.temp}°C</p>
                      <p className={cn('text-xs', day.suitable ? 'text-green-600' : 'text-red-600')}>
                        {day.suitable ? 'Good' : 'Poor'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Recent Alerts */}
            <Card>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Bell className="w-5 h-5 text-gray-500" />
                  <h3 className="font-semibold text-gray-800">Recent Activity</h3>
                </div>
                <span className="text-xs text-amber-600 font-medium bg-amber-50 px-2 py-1 rounded-full">
                  {recentAlerts.length} new
                </span>
              </div>
              <div className="space-y-1">
                {recentAlerts.map((alert) => (
                  <AlertItem
                    key={alert.id}
                    type={alert.type}
                    message={alert.message}
                    time={alert.time}
                  />
                ))}
              </div>
            </Card>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-amber-100 bg-white/50 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              🐝 BeeHive Monitor v1.0 • Hive ID: {hiveData.id}
            </p>
            <p className="text-sm text-gray-400">
              Last sync: {new Date().toLocaleString()}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
