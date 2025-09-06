import { create } from 'zustand'
import { nanoid } from "nanoid"

export type Alert = {
  id: string,
  type: "success" | "info" | "warning" | "danger",
  text: string,
  onClick?: (closeAlert: () => void) => void,
  description?: string
}

type AlertStore = {
  alerts: Alert[];
  addAlert: (newAlert: Omit<Alert, "id">) => void,
  removeAlert: (alertId: string) => void,
  clearAlerts: () => void
}

export const useAlert = create<AlertStore>()((set) => ({
  alerts: [],
  addAlert: (newAlert: Omit<Alert, "id">) => set(state => ({ alerts: [...state.alerts, { ...newAlert, id: nanoid() }] })),
  removeAlert: (alertId: string) => set(state => ({ alerts: state.alerts.filter(alert => alert.id !== alertId) })),
  clearAlerts: () => set({ alerts: [] })
}))