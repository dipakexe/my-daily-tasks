"use client"

import { useParams } from "next/navigation"
import { useState, useCallback } from "react"
import { useProject } from "@/hooks/use-projects"
import { useIssues, useUpdateIssue } from "@/hooks/use-issues"
import { CreateIssueDialog } from "@/components/dialog-forms/create-issue-dialog"
import { KanbanColumn } from "@/components/kanban-column"
import { EmptyState } from "@/components/empty-state"
import { KanbanSkeleton } from "@/components/skeleton-loader"
import { toast } from "sonner"
import type { Issue, Status } from "@/types"

const STATUSES: Status[] = ["todo", "in_progress", "done"]

export default function ProjectDetailPage() {
  const params = useParams()
  const id = params.id as string

  const { data: project, isLoading: projectLoading } = useProject(id)
  const { data: issues, isLoading: issuesLoading } = useIssues(id)
  const updateIssue = useUpdateIssue()

  const [draggedIssue, setDraggedIssue] = useState<Issue | null>(null)

  const handleDragStart = useCallback((_e: React.DragEvent, issue: Issue) => {
    setDraggedIssue(issue)
  }, [])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
  }, [])

  const handleDrop = useCallback(
    async (e: React.DragEvent, newStatus: Status) => {
      e.preventDefault()
      if (!draggedIssue || draggedIssue.status === newStatus) return

      try {
        await updateIssue.mutateAsync({
          id: draggedIssue.id,
          status: newStatus,
        })
        toast.success(`Moved to ${newStatus.replace("_", " ")}`)
      } catch {
        toast.error("Failed to move issue")
      }

      setDraggedIssue(null)
    },
    [draggedIssue, updateIssue]
  )

  const isLoading = projectLoading || issuesLoading

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 skeleton rounded" />
        <KanbanSkeleton />
      </div>
    )
  }

  if (!project) {
    return (
      <EmptyState
        title="Project not found"
        description="The project you're looking for doesn't exist."
      />
    )
  }

  const groupedIssues = STATUSES.reduce(
    (acc, status) => {
      acc[status] = (issues || []).filter((i) => i.status === status)
      return acc
    },
    {} as Record<Status, Issue[]>
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{project.name}</h1>
          {project.description && (
            <p className="text-sm text-muted-foreground mt-1">
              {project.description}
            </p>
          )}
        </div>
        <CreateIssueDialog projectId={project.id} />
      </div>

      <div className="flex flex-col md:flex-row gap-4 overflow-x-auto pb-4">
        {STATUSES.map((status) => (
          <KanbanColumn
            key={status}
            status={status}
            issues={groupedIssues[status]}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          />
        ))}
      </div>
    </div>
  )
}
