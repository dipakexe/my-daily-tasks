"use client"

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { createClient } from "@/lib/supabase/client"
import { createProject, deleteProject } from "@/app/actions/projects"
import type { Project } from "@/types"

export function useProjects() {
  return useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      const supabase = createClient()
      const { data } = await supabase
        .from("projects")
        .select("*, issues(count)")
        .order("created_at", { ascending: false })

      return (data || []).map((p) => ({
        ...p,
        issue_count: (p as unknown as { issues: { count: number }[] }).issues?.[0]?.count ?? 0,
      })) as Project[]
    },
  })
}

export function useProject(id: string) {
  return useQuery({
    queryKey: ["projects", id],
    queryFn: async () => {
      const supabase = createClient()
      const { data } = await supabase
        .from("projects")
        .select("*, issues(count)")
        .eq("id", id)
        .single()

      if (!data) return null

      return {
        ...data,
        issue_count: (data as unknown as { issues: { count: number }[] }).issues?.[0]?.count ?? 0,
      } as Project
    },
    enabled: !!id,
  })
}

export function useCreateProject() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: { name: string; description?: string }) => {
      const result = await createProject(data)
      if (result.error) throw new Error(result.error)
      return result.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] })
    },
  })
}

export function useDeleteProject() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => {
      const result = await deleteProject(id)
      if (result.error) throw new Error(result.error)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] })
    },
  })
}
