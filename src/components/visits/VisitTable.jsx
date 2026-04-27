import { Edit } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatDate, formatTime } from '../../utils/formatters';

export const VisitTable = ({ visits, onEdit }) => {
  return (
    <div className="w-full overflow-x-auto bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
      <table className="w-full whitespace-nowrap text-left text-sm">
        <thead className="bg-gray-50 dark:bg-gray-900/50 text-gray-500 dark:text-gray-400 font-medium border-b border-gray-100 dark:border-gray-700">
          <tr>
            <th className="px-6 py-4">Patient Name</th>
            <th className="px-6 py-4">Practitioner</th>
            <th className="px-6 py-4">Date</th>
            <th className="px-6 py-4">Time</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 dark:divide-gray-700 text-gray-700 dark:text-gray-300">
          {visits.map((visit) => (
            <tr key={visit.name} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
              <td className="px-6 py-4 font-medium">{visit.patient_name || visit.patient}</td>
              <td className="px-6 py-4">{visit.practitioner_name || visit.practitioner}</td>
              <td className="px-6 py-4">{formatDate(visit.appointment_date)}</td>
              <td className="px-6 py-4">{formatTime(visit.appointment_time)}</td>
              <td className="px-6 py-4">
                <Badge status={visit.visit_status} />
              </td>
              <td className="px-6 py-4 text-right">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => onEdit(visit)}
                  className="px-2"
                >
                  <Edit size={16} className="text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400" />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
