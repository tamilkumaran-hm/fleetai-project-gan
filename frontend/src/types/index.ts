// ── Auth ────────────────────────────────────────────────────────────────────
export interface User {
  id: string
  email: string
  full_name: string
  role: 'admin' | 'fleet_manager' | 'driver' | 'mechanic' | 'analyst'
  is_active: boolean
  created_at: string
}

export interface AuthTokens {
  access: string
  refresh: string
}

// ── Vehicle ──────────────────────────────────────────────────────────────────
export type VehicleStatus = 'active' | 'maintenance' | 'idle' | 'retired'
export type FuelType = 'diesel' | 'petrol' | 'electric' | 'hybrid'

export interface Vehicle {
  id: string
  registration_number: string
  make: string
  model: string
  year: number
  fuel_type: FuelType
  status: VehicleStatus
  mileage: number
  last_maintenance: string | null
  assigned_driver: string | null
  created_at: string
}

// ── Driver ───────────────────────────────────────────────────────────────────
export type DriverStatus = 'available' | 'on_route' | 'off_duty' | 'suspended'

export interface Driver {
  id: string
  user: string
  license_number: string
  license_expiry: string
  status: DriverStatus
  total_trips: number
  rating: number
  created_at: string
}

// ── Route ────────────────────────────────────────────────────────────────────
export type RouteStatus = 'planned' | 'in_progress' | 'completed' | 'cancelled'

export interface Route {
  id: string
  vehicle: string
  driver: string
  origin: string
  destination: string
  distance_km: number
  status: RouteStatus
  scheduled_start: string
  actual_start: string | null
  actual_end: string | null
  created_at: string
}

// ── Maintenance ───────────────────────────────────────────────────────────────
export type MaintenanceType = 'scheduled' | 'emergency' | 'inspection'
export type MaintenanceStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled'

export interface MaintenanceRecord {
  id: string
  vehicle: string
  mechanic: string
  type: MaintenanceType
  status: MaintenanceStatus
  description: string
  cost: number
  scheduled_date: string
  completed_date: string | null
  created_at: string
}

// ── Alert ─────────────────────────────────────────────────────────────────────
export type AlertSeverity = 'low' | 'medium' | 'high' | 'critical'
export type AlertType = 'breakdown' | 'maintenance_due' | 'license_expiry' | 'route_delay' | 'fuel_low'

export interface Alert {
  id: string
  vehicle: string | null
  driver: string | null
  type: AlertType
  severity: AlertSeverity
  message: string
  is_resolved: boolean
  resolved_at: string | null
  created_at: string
}

// ── API Response ─────────────────────────────────────────────────────────────
export interface PaginatedResponse<T> {
  count: number
  total_pages: number
  current_page: number
  next: string | null
  previous: string | null
  results: T[]
}

export interface ApiError {
  success: false
  status_code: number
  errors: Record<string, string[]> | string
}
