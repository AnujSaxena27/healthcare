import { useEffect } from 'react';
import { CalendarDays, CheckCircle, Clock, FileText, Activity } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Skeleton } from '../components/ui/Skeleton';
import { ErrorState } from '../components/ui/ErrorState';
import { useFetch } from '../hooks/useFetch';
import { getDashboardStats } from '../services/api';

const METRIC_CONFIG = [
  { key: 'totalAppointments', label: 'Total Appointments Today', icon: CalendarDays, color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-100 dark:bg-blue-900/50' },
  { key: 'checkedIn', label: 'Checked In Patients', icon: CheckCircle, color: 'text-indigo-600 dark:text-indigo-400', bg: 'bg-indigo-100 dark:bg-indigo-900/50' },
  { key: 'consultationDone', label: 'Consultation Done', icon: Activity, color: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-100 dark:bg-orange-900/50' },
  { key: 'billingPending', label: 'Billing Pending', icon: FileText, color: 'text-red-600 dark:text-red-400', bg: 'bg-red-100 dark:bg-red-900/50' },
  { key: 'completed', label: 'Completed Visits', icon: Clock, color: 'text-green-600 dark:text-green-400', bg: 'bg-green-100 dark:bg-green-900/50' },
];

export const Dashboard = () => {
  const { execute, data, loading, error } = useFetch(getDashboardStats);

  useEffect(() => {
    execute();
  }, [execute]);

  if (error) {
    return <ErrorState message={error} onRetry={execute} />;
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Daily Patient Visit Summary</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {METRIC_CONFIG.map((metric) => (
          <Card key={metric.key} className="p-6 flex flex-col justify-between group hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
              <div className={`p-3 rounded-lg ${metric.bg}`}>
                <metric.icon className={`w-6 h-6 ${metric.color}`} />
              </div>
            </div>
            
            <div className="mt-4">
              {loading || !data ? (
                <Skeleton className="h-8 w-16 mb-1" />
              ) : (
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
                  {data[metric.key] || 0}
                </h3>
              )}
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
                {metric.label}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
