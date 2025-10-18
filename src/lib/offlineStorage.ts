const OFFLINE_COMPLAINTS_KEY = 'grievance_offline_complaints';

export interface OfflineComplaint {
  id: string;
  citizen_name: string;
  citizen_phone: string;
  language: string;
  voice_blob?: Blob;
  description: string;
  category_id: string;
  location: string;
  timestamp: string;
}

export const saveOfflineComplaint = (complaint: OfflineComplaint): void => {
  const complaints = getOfflineComplaints();
  complaints.push(complaint);
  localStorage.setItem(OFFLINE_COMPLAINTS_KEY, JSON.stringify(complaints));
};

export const getOfflineComplaints = (): OfflineComplaint[] => {
  const data = localStorage.getItem(OFFLINE_COMPLAINTS_KEY);
  return data ? JSON.parse(data) : [];
};

export const clearOfflineComplaints = (): void => {
  localStorage.removeItem(OFFLINE_COMPLAINTS_KEY);
};

export const removeOfflineComplaint = (id: string): void => {
  const complaints = getOfflineComplaints().filter(c => c.id !== id);
  localStorage.setItem(OFFLINE_COMPLAINTS_KEY, JSON.stringify(complaints));
};
