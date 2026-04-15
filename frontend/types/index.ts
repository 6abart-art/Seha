/**
 * أنواع البيانات المستخدمة في التطبيق
 */

export interface User {
  id: string
  nin_hash: string
  role: 'doctor' | 'pharmacist' | 'patient' | 'admin'
  email?: string
  name?: string
  created_at: Date
}

export interface Prescription {
  id: string
  doctor_id: string
  patient_id: string
  encrypted_blob: string
  pharmacy_encrypted_blob?: string | null
  status: 'pending' | 'dispensed'
  dispensed_by?: string | null
  dispensed_at?: Date | null
  created_at: Date
  updated_at?: Date
}

export interface Patient {
  id: string
  nin_hash: string
  public_key?: string | null
  medical_history_encrypted?: string
  created_at: Date
  updated_at?: Date
}

export interface Medication {
  name: string
  dosage: string
  frequency: string
  duration: string
  notes?: string
}

export interface SecurityLog {
  id: string
  user_id?: string
  type: string
  location: string
  severity: 'low' | 'medium' | 'high'
  metadata?: Record<string, unknown>
  created_at: Date
}

export interface ApiResponse<T> {
  success: boolean
  message: string
  data?: T
  error?: string
}

export interface LoginRequest {
  nin: string
  password: string
}

export interface LoginResponse {
  token: string
  user: User
  expiresIn: number
}

export interface RegisterRequest {
  nin: string
  password: string
  name: string
  role: 'doctor' | 'pharmacist' | 'patient'
}

export interface CreatePrescriptionRequest {
  patient_nin_hash: string
  medications: Medication[]
  notes?: string
  encrypted_blob: string
  pharmacy_encrypted_blob?: string
}

export interface DispensePrescriptionRequest {
  prescription_id: string
  dispensed_by: string
  pharmacy_encrypted_blob: string
}
