import { useState, useEffect, useCallback } from 'react';
import { Plus, Search, Filter } from 'lucide-react';
import { useFetch } from '../hooks/useFetch';
import { getPatientVisits } from '../services/api';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { Skeleton } from '../components/ui/Skeleton';
import { EmptyState } from '../components/ui/EmptyState';
import { ErrorState } from '../components/ui/ErrorState';
import { VisitTable } from '../components/visits/VisitTable';
import { VisitForm } from '../components/visits/VisitForm';
import { VISIT_STATUSES } from '../utils/constants';

export const PatientVisits = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedVisit, setSelectedVisit] = useState(null);
  
  // Filtering states
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDate, setFilterDate] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  const { execute: fetchVisits, data, loading, error } = useFetch(getPatientVisits);

  const loadVisits = useCallback(() => {
    const filters = [];
    if (filterDate) filters.push(['appointment_date', '=', filterDate]);
    if (filterStatus) filters.push(['visit_status', '=', filterStatus]);
    
    // We request optimized fields as per the plan
    const fields = ["name", "patient", "patient_name", "practitioner", "practitioner_name", "appointment_date", "appointment_time", "visit_status", "notes"];
    const orderBy = "creation desc";

    fetchVisits(filters, fields, orderBy);
  }, [fetchVisits, filterDate, filterStatus]);

  useEffect(() => {
    loadVisits();
  }, [loadVisits]);

  const handleOpenModal = (visit = null) => {
    setSelectedVisit(visit);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setSelectedVisit(null);
    setIsModalOpen(false);
  };

  const handleSuccess = () => {
    handleCloseModal();
    loadVisits();
  };

  // Local search filter (since standard Frappe get_list doesn't support 'like' natively via basic filters array without advanced operator, we do local client filtering for fast UX, or we can use the Frappe search)
  const filteredVisits = data?.filter(v => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (v.patient_name || v.patient || '').toLowerCase().includes(q) ||
           (v.practitioner_name || v.practitioner || '').toLowerCase().includes(q);
  }) || [];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Patient Visits</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Manage and track all patient appointments</p>
        </div>
        <Button onClick={() => handleOpenModal()} className="w-full sm:w-auto">
          <Plus size={18} className="mr-2" />
          Add Visit
        </Button>
      </div>

      <div className="flex flex-col md:flex-row gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <div className="flex-1 relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search patients or doctors..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
          />
        </div>
        <div className="flex gap-4">
          <input
            type="date"
            value={filterDate}
            onChange={(e) => setFilterDate(e.target.value)}
            className="px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
          />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
          >
            <option value="">All Statuses</option>
            {VISIT_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div>
        {loading && !data ? (
          <div className="space-y-4">
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
          </div>
        ) : error ? (
          <ErrorState message={error} onRetry={loadVisits} />
        ) : filteredVisits.length === 0 ? (
          <EmptyState 
            title={searchQuery || filterDate || filterStatus ? "No matches found" : "No visits scheduled"}
            description={searchQuery || filterDate || filterStatus ? "Try adjusting your filters or search term." : "Click 'Add Visit' to create a new patient appointment."}
          />
        ) : (
          <VisitTable visits={filteredVisits} onEdit={handleOpenModal} />
        )}
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal}
        title={selectedVisit ? "Update Patient Visit" : "New Patient Visit"}
      >
        <VisitForm 
          initialData={selectedVisit} 
          onSuccess={handleSuccess} 
          onCancel={handleCloseModal} 
        />
      </Modal>
    </div>
  );
};
