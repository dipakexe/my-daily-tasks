export type Status = "todo" | "in_progress" | "done"

export type Priority = "low" | "medium" | "high"

export interface Workspace {
  id: string
  name: string
  user_id: string
  created_at: string
  updated_at: string
}

export interface Project {
  id: string
  name: string
  description: string | null
  workspace_id: string
  created_at: string
  updated_at: string
  issue_count?: number
}

export interface Issue {
  id: string
  title: string
  description: string
  status: Status
  priority: Priority
  assignee: string
  project_id: string
  created_at: string
  updated_at: string
}

export interface Profile {
  id: string
  full_name: string | null
  avatar_url: string | null
  created_at: string
  updated_at: string
}

export const STATUS_LABELS: Record<Status, string> = {
  todo: "Todo",
  in_progress: "In Progress",
  done: "Done",
}

export const PRIORITY_LABELS: Record<Priority, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
}
