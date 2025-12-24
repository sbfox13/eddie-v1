import {
  placeholderGroup,
  placeholderUsers,
  placeholderSites,
  placeholderCameras,
  placeholderNotifications,
} from "./placeholder-data"
import type { Site, Camera, User, Notification } from "./types"
export { formatDateTime, formatDate, formatTime, formatRelativeTime } from "./format"

// Get all sites for a group
export function getSitesForGroup(group_id: string): Site[] {
  return placeholderSites.filter((site) => site.group_id === group_id)
}

// Get all cameras for a site
export function getCamerasForSite(site_id: string): Camera[] {
  return placeholderCameras.filter((camera) => camera.site_id === site_id)
}

// Get users for a group
export function getUsersForGroup(group_id: string): User[] {
  return placeholderUsers.filter((user) => user.group_id === group_id)
}

// Get user by ID
export function getUserById(user_id: string): User | undefined {
  return placeholderUsers.find((user) => user.user_id === user_id)
}

// Get camera by ID
export function getCameraById(camera_id: string): Camera | undefined {
  return placeholderCameras.find((camera) => camera.camera_id === camera_id)
}

// Get site by ID
export function getSiteById(site_id: string): Site | undefined {
  return placeholderSites.find((site) => site.site_id === site_id)
}

// Get the current group (single group for now)
export function getCurrentGroup() {
  return placeholderGroup
}

export function getSiteForCamera(camera_id: string): Site | undefined {
  const camera = getCameraById(camera_id)
  if (!camera) return undefined
  return getSiteById(camera.site_id)
}

// Get all notifications for a site, sorted newest first
export function getNotificationsForSite(site_id: string): Notification[] {
  return placeholderNotifications
    .filter((notification) => notification.site_id === site_id)
    .sort((a, b) => new Date(b.triggered_at).getTime() - new Date(a.triggered_at).getTime())
}

// Get recent notifications for a site with a limit
export function getRecentNotificationsForSite(site_id: string, limit = 3): Notification[] {
  return getNotificationsForSite(site_id).slice(0, limit)
}

// Get unacknowledged notifications for a site
export function getUnacknowledgedNotificationsForSite(site_id: string): Notification[] {
  return getNotificationsForSite(site_id).filter((n) => n.acknowledged_at === null)
}

// Get notifications for a specific camera
export function getNotificationsForCamera(camera_id: string): Notification[] {
  return placeholderNotifications
    .filter((notification) => notification.camera_id === camera_id)
    .sort((a, b) => new Date(b.triggered_at).getTime() - new Date(a.triggered_at).getTime())
}

// Get recent notifications for a specific camera
export function getRecentNotificationsForCamera(camera_id: string, limit = 2): Notification[] {
  return getNotificationsForCamera(camera_id).slice(0, limit)
}
