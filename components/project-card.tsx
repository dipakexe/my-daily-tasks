"use client"

import Link from "next/link"
import { FolderKanban, Layers, Trash2 } from "lucide-react"
import { useDeleteProject } from "@/hooks/use-projects"
import { toast } from "sonner"
import type { Project } from "@/types"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ConfirmDelete } from "@/components/confirm-delete"

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const deleteProject = useDeleteProject()

  async function handleDelete() {
    try {
      await deleteProject.mutateAsync(project.id)
      toast.success("Project deleted")
    } catch {
      toast.error("Failed to delete project")
    }
  }

  return (
    <Link href={`/projects/${project.id}`}>
      <Card className="group transition-all hover:shadow-md hover:border-primary/50">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <FolderKanban className="h-5 w-5" />
              </div>
              <div>
                <CardTitle className="text-base">{project.name}</CardTitle>
                {project.description && (
                  <p className="text-sm text-muted-foreground line-clamp-1 mt-0.5">
                    {project.description}
                  </p>
                )}
              </div>
            </div>
            <div
              onClick={(e) => e.preventDefault()}
              className="opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ConfirmDelete
                title="Delete Project"
                description={`Are you sure you want to delete "${project.name}"? This will also delete all issues in this project.`}
                onConfirm={handleDelete}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Layers className="h-4 w-4" />
            <span>{project.issue_count ?? 0} issues</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
