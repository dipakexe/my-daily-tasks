"use client"

import Link from "next/link"
import { useProjects } from "@/hooks/use-projects"
import { useIssues } from "@/hooks/use-issues"
import { useQuery } from "@tanstack/react-query"
import { createClient } from "@/lib/supabase/client"
import {
  FolderKanban,
  ListTodo,
  CircleDot,
  CheckCircle2,
  ArrowRight,
} from "lucide-react"
import type { Issue } from "@/types"

import { DashboardCard } from "@/components/dashboard-card"
import { StatsCardSkeleton } from "@/components/skeleton-loader"
import { StatusBadge } from "@/components/status-badge"
import { PriorityBadge } from "@/components/priority-badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { EmptyState } from "@/components/empty-state"

export default function DashboardPage() {
  const { data: projects, isLoading: projectsLoading } = useProjects()

  const projectIds = projects?.map((p) => p.id) || []

  const { data: allIssues, isLoading: issuesLoading } = useQuery({
    queryKey: ["all-issues", projectIds],
    queryFn: async () => {
      if (projectIds.length === 0) return []
      const supabase = createClient()
      const { data } = await supabase
        .from("issues")
        .select("*")
        .in("project_id", projectIds)
        .order("updated_at", { ascending: false })
      return (data || []) as Issue[]
    },
    enabled: projectIds.length > 0,
  })

  const isLoading = projectsLoading || issuesLoading

  const totalProjects = projects?.length || 0
  const totalIssues = allIssues?.length || 0
  const todoCount = allIssues?.filter((i) => i.status === "todo").length || 0
  const inProgressCount =
    allIssues?.filter((i) => i.status === "in_progress").length || 0
  const doneCount = allIssues?.filter((i) => i.status === "done").length || 0
  const recentIssues = allIssues?.slice(0, 5) || []

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-sm text-muted-foreground">Overview of your workspace</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <StatsCardSkeleton key={i} />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground">Overview of your workspace</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <DashboardCard
          title="Total Projects"
          value={totalProjects}
          icon={<FolderKanban className="h-4 w-4" />}
        />
        <DashboardCard
          title="Total Issues"
          value={totalIssues}
          icon={<ListTodo className="h-4 w-4" />}
        />
        <DashboardCard
          title="In Progress"
          value={inProgressCount}
          icon={<CircleDot className="h-4 w-4" />}
          description={`${todoCount} todo · ${doneCount} done`}
        />
        <DashboardCard
          title="Completed"
          value={doneCount}
          icon={<CheckCircle2 className="h-4 w-4" />}
          description={
            totalIssues > 0
              ? `${Math.round((doneCount / totalIssues) * 100)}% of all issues`
              : "No issues yet"
          }
        />
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Recent Issues</CardTitle>
          <Button variant="ghost" size="sm" render={<Link href="/projects" />}>
            View all
            <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent>
          {recentIssues.length === 0 ? (
            <EmptyState
              title="No recent issues"
              description="Issues you create will appear here."
            />
          ) : (
            <div className="space-y-3">
              {recentIssues.map((issue) => (
                <Link
                  key={issue.id}
                  href={`/issues/${issue.id}`}
                  className="flex items-center justify-between rounded-lg border p-3 transition-colors hover:bg-muted/50"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">
                      {issue.title}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 ml-4 shrink-0">
                    <StatusBadge status={issue.status} />
                    <PriorityBadge priority={issue.priority} />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
