"use client"

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { createClient } from "@/lib/supabase/client"
import { createIssue, updateIssue, deleteIssue } from "@/app/actions/issues"
import type { Issue, Status } from "@/types"

export function useIssues(projectId: string) {
  return useQuery({
    queryKey: ["issues", projectId],
    queryFn: async () => {
      const supabase = createClient()
      const { data } = await supabase
        .from("issues")
        .select("*")
        .eq("project_id", projectId)
        .order("created_at", { ascending: false })

      return (data || []) as Issue[]
    },
    enabled: !!projectId,
  })
}

export function useIssue(id: string) {
  return useQuery({
    queryKey: ["issue", id],
    queryFn: async () => {
      const supabase = createClient()
      const { data } = await supabase
        .from("issues")
        .select("*")
        .eq("id", id)
        .single()

      return data as Issue | null
    },
    enabled: !!id,
  })
}

export function useCreateIssue() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: {
      title: string
      description?: string
      priority?: string
      assignee?: string
      project_id: string
    }) => {
      const result = await createIssue(data)
      if (result.error) throw new Error(result.error)
      return result.data
    },
    onSuccess: (data) => {
      if (data) {
        queryClient.invalidateQueries({ queryKey: ["issues", data.project_id] })
        queryClient.invalidateQueries({ queryKey: ["projects"] })
      }
    },
  })
}

export function useUpdateIssue() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: {
      id: string
      title?: string
      description?: string
      status?: Status
      priority?: string
      assignee?: string
    }) => {
      const result = await updateIssue(data)
      if (result.error) throw new Error(result.error)
      return result.data
    },
    onSuccess: (data) => {
      if (data) {
        queryClient.invalidateQueries({ queryKey: ["issues"] })
        queryClient.invalidateQueries({ queryKey: ["issue", data.id] })
        queryClient.invalidateQueries({ queryKey: ["projects"] })
      }
    },
  })
}

export function useDeleteIssue() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => {
      const result = await deleteIssue(id)
      if (result.error) throw new Error(result.error)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["issues"] })
      queryClient.invalidateQueries({ queryKey: ["projects"] })
    },
  })
}
