import { useState, useEffect } from 'react';
import { Button } from '../ui/Button';
import { usePost, useFetch } from '../../hooks/useFetch'; // Note: usePost will be imported from usePost hook actually
import { getPatientDropdown, getPractitionerDropdown, createPatientVisit, updatePatientVisit } from '../../services/api';
import { useToast } from '../ui/Toast';
import { VISIT_STATUSES } from '../../utils/constants';

// We import usePost from the separate file
import { usePost as usePostMutation } from '../../hooks/usePost';

export const VisitForm = ({ initialData, onSuccess, onCancel }) => {
  const [formData, setFormData] = useState({
    patient: '',
    practitioner: '',
    appointment_date: '',
    appointment_time: '',
    visit_status: 'Scheduled',
    notes: ''
  });

  const { execute: fetchPatients, data: patientsData, loading: patientsLoading } = useFetch(getPatientDropdown);
  const { execute: fetchPractitioners, data: practitionersData, loading: practitionersLoading } = useFetch(getPractitionerDropdown);
  const { execute: saveVisit, loading: saving } = usePostMutation(initialData ? 
    (data) => updatePatientVisit(initialData.name, data) : 
    createPatientVisit
  );
  
  const { addToast } = useToast();

  useEffect(() => {
    fetchPatients();
    fetchPractitioners();
    
    if (initialData) {
      setFormData({
        patient: initialData.patient || '',
        practitioner: initialData.practitioner || '',
        appointment_date: initialData.appointment_date || '',
        appointment_time: initialData.appointment_time || '',
        visit_status: initialData.visit_status || 'Scheduled',
        notes: initialData.notes || ''
      });
    }
  }, [initialData, fetchPatients, fetchPractitioners]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await saveVisit(formData);
      addToast(`Visit successfully ${initialData ? 'updated' : 'created'}`, 'success');
      if (onSuccess) onSuccess();
    } catch (error) {
      // Error handled globally or via usePost hook error state, but toast here for UX
      addToast(`Failed to ${initialData ? 'update' : 'create'} visit.`, 'error');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Patient *
          </label>
          <select
            name="patient"
            value={formData.patient}
            onChange={handleChange}
            required
            className="w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            disabled={patientsLoading || !!initialData} // Usually patient isn't changed on update
          >
            <option value="">Select Patient</option>
            {patientsData?.map(p => (
              <option key={p.name} value={p.name}>
                {p.patient_name || p.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Practitioner *
          </label>
          <select
            name="practitioner"
            value={formData.practitioner}
            onChange={handleChange}
            required
            className="w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            disabled={practitionersLoading}
          >
            <option value="">Select Doctor</option>
            {practitionersData?.map(d => (
              <option key={d.name} value={d.name}>
                {d.practitioner_name || d.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Appointment Date *
          </label>
          <input
            type="date"
            name="appointment_date"
            value={formData.appointment_date}
            onChange={handleChange}
            required
            className="w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Appointment Time *
          </label>
          <input
            type="time"
            name="appointment_time"
            value={formData.appointment_time}
            onChange={handleChange}
            required
            className="w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Visit Status *
          </label>
          <select
            name="visit_status"
            value={formData.visit_status}
            onChange={handleChange}
            required
            className="w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            {VISIT_STATUSES.map(status => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Notes
          </label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows={3}
            className="w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            placeholder="Add any additional notes here..."
          />
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t border-gray-100 dark:border-gray-700">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" isLoading={saving}>
          {initialData ? 'Update Visit' : 'Create Visit'}
        </Button>
      </div>
    </form>
  );
};
