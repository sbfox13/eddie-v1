// Types matching backend schema exactly

export type GroupType = "Residential" | "Commercial"
export type PlanType = "Basic" | "Plus" | "Pro" | "Commercial"
export type GroupStatus = "Active" | "Inactive" | "Suspended"
export type UserRole = "Primary Admin" | "Admin" | "Standard" | "View-only" | "Temporary"
export type UserStatus = "Active" | "Disabled"
export type SiteStatus = "Active" | "Inactive"
export type SiteMode = "Standby" | "Swim" | "Off"
export type ModeSource = "Manual" | "Schedule" | "Automation" | "System"
export type OnlineStatus = "Online" | "Offline"
export type LensStatus = "Clear" | "Covered"
export type NotificationType = "AI Alert" | "Mode Change" | "News"
export type AlertType =
  | "Unauthorized Access – Adult"
  | "Unauthorized Access – Child"
  | "Unauthorized Access – Person"
  | "Unauthorized Access – Pet"
  | "Possible Drowning"
  | "CPR in Progress"
  | "N/A"

export interface Group {
  group_id: string
  group_name: string
  group_type: GroupType
  plan_type: PlanType
  primary_admin_id: string
  status: GroupStatus
  created_at: string
}

export interface User {
  user_id: string
  group_id: string
  first_name: string
  last_name: string
  user_email: string
  user_phone: string
  profile_photo_url: string | null
  user_role: UserRole
  status: UserStatus
  // UI-only extension for Temporary users
  schedule?: {
    start_date: string
    end_date: string
    access_days: string[]
    access_hours: { start: string; end: string }
  }
}

export interface Site {
  site_id: string
  group_id: string
  site_name: string
  address: string
  access_notes: string
  status: SiteStatus
  current_mode: SiteMode
  current_mode_updated_at: string
  current_mode_updated_by: string
  mode_source: ModeSource
  timezone: string
}

export interface Camera {
  camera_id: string
  site_id: string
  camera_name: string
  online_status: OnlineStatus
  last_seen_at: string
  ai_model_version: string
  firmware_version: string
  lens_status: LensStatus
  connection_type: "PoE" | "Wi-Fi"
  uptime: string
  ai_status: "Running" | "Updating" | "Paused"
}

export interface Notification {
  notification_id: string
  group_id: string
  site_id: string
  camera_id: string
  notification_type: NotificationType
  alert_type: AlertType
  triggered_at: string
  acknowledged_at: string | null
  acknowledged_by: string | null
  // UI-only extension for News type
  headline?: string
}
