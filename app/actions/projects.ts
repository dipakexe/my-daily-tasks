"use server"

import { revalidatePath } from "next/cache"
import { createServerSupabaseClient } from "@/lib/supabase/server"

export async function createProject(data: {
  name: string
  description?: string
}) {
  const supabase = await createServerSupabaseClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return { error: "Unauthorized" }

  const { data: workspace } = await supabase
    .from("workspaces")
    .select("id")
    .eq("user_id", user.id)
    .single()

  if (!workspace) return { error: "No workspace found" }

  const { data: project, error } = await supabase
    .from("projects")
    .insert({
      name: data.name,
      description: data.description || null,
      workspace_id: workspace.id,
    })
    .select()
    .single()

  revalidatePath("/projects")
  return { data: project, error: error?.message }
}

export async function deleteProject(id: string) {
  const supabase = await createServerSupabaseClient()
  const { error } = await supabase.from("projects").delete().eq("id", id)

  revalidatePath("/projects")
  return { error: error?.message }
}
