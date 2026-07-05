"use client"

import { useProjects } from "@/hooks/use-projects"
import { CreateProjectDialog } from "@/components/dialog-forms/create-project-dialog"
import { ProjectCard } from "@/components/project-card"
import { EmptyState } from "@/components/empty-state"
import { CardSkeleton } from "@/components/skeleton-loader"

export default function ProjectsPage() {
  const { data: projects, isLoading } = useProjects()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Projects</h1>
          <p className="text-sm text-muted-foreground">
            Manage your projects and track issues
          </p>
        </div>
        <CreateProjectDialog />
      </div>

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      ) : projects && projects.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No projects yet"
          description="Create your first project to start tracking issues."
        />
      )}
    </div>
  )
}
