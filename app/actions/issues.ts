"use server"

import { revalidatePath } from "next/cache"
import { createServerSupabaseClient } from "@/lib/supabase/server"
import type { Status } from "@/types"

export async function createIssue(data: {
  title: string
  description?: string
  priority?: string
  assignee?: string
  project_id: string
}) {
  const supabase = await createServerSupabaseClient()

  const { data: issue, error } = await supabase
    .from("issues")
    .insert({
      title: data.title,
      description: data.description || "",
      priority: data.priority || "medium",
      assignee: data.assignee || "",
      project_id: data.project_id,
    })
    .select()
    .single()

  revalidatePath(`/projects/${data.project_id}`)
  return { data: issue, error: error?.message }
}

export async function updateIssue(data: {
  id: string
  title?: string
  description?: string
  status?: Status
  priority?: string
  assignee?: string
}) {
  const supabase = await createServerSupabaseClient()

  const updates: Record<string, unknown> = {}
  if (data.title !== undefined) updates.title = data.title
  if (data.description !== undefined) updates.description = data.description
  if (data.status !== undefined) updates.status = data.status
  if (data.priority !== undefined) updates.priority = data.priority
  if (data.assignee !== undefined) updates.assignee = data.assignee

  const { data: issue, error } = await supabase
    .from("issues")
    .update(updates)
    .eq("id", data.id)
    .select()
    .single()

  if (issue) {
    revalidatePath(`/issues/${issue.id}`)
    revalidatePath(`/projects/${issue.project_id}`)
  }
  return { data: issue, error: error?.message }
}

export async function deleteIssue(id: string) {
  const supabase = await createServerSupabaseClient()

  const { data: issue } = await supabase
    .from("issues")
    .select("project_id")
    .eq("id", id)
    .single()

  const { error } = await supabase.from("issues").delete().eq("id", id)

  if (issue) {
    revalidatePath(`/projects/${issue.project_id}`)
  }
  revalidatePath("/projects")
  return { error: error?.message }
}
