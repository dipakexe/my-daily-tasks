"use client"

import { useParams, useRouter } from "next/navigation"
import { useIssue, useUpdateIssue, useDeleteIssue } from "@/hooks/use-issues"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Loader2, ArrowLeft, Calendar } from "lucide-react"
import { toast } from "sonner"
import Link from "next/link"
import { STATUS_LABELS, type Status } from "@/types"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { StatusBadge } from "@/components/status-badge"
import { PriorityBadge } from "@/components/priority-badge"
import { Skeleton } from "@/components/ui/skeleton"
import { ConfirmDelete } from "@/components/confirm-delete"
import { EmptyState } from "@/components/empty-state"

const schema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  status: z.string(),
  priority: z.string(),
  assignee: z.string().optional(),
})

type FormData = z.infer<typeof schema>

export default function IssueDetailPage() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string

  const { data: issue, isLoading } = useIssue(id)
  const updateIssue = useUpdateIssue()
  const deleteIssue = useDeleteIssue()

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    values: issue
      ? {
          title: issue.title,
          description: issue.description || "",
          status: issue.status,
          priority: issue.priority,
          assignee: issue.assignee || "",
        }
      : undefined,
  })

  async function onSubmit(data: FormData) {
    try {
      await updateIssue.mutateAsync({ id, ...data, status: data.status as Status })
      toast.success("Issue updated")
    } catch {
      toast.error("Failed to update issue")
    }
  }

  async function handleDelete() {
    try {
      await deleteIssue.mutateAsync(id)
      toast.success("Issue deleted")
      router.push(`/projects/${issue?.project_id}`)
    } catch {
      toast.error("Failed to delete issue")
    }
  }

  if (isLoading) {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <Skeleton className="h-8 w-32" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-32 w-full" />
      </div>
    )
  }

  if (!issue) {
    return (
      <EmptyState
        title="Issue not found"
        description="The issue you're looking for doesn't exist."
      />
    )
  }

  const isPending = updateIssue.isPending

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" render={<Link href={`/projects/${issue.project_id}`} />}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div className="flex items-center gap-2">
          <StatusBadge status={issue.status} />
          <PriorityBadge priority={issue.priority} />
        </div>
        <div className="flex-1" />
        <ConfirmDelete
          title="Delete Issue"
          description="Are you sure you want to delete this issue? This action cannot be undone."
          onConfirm={handleDelete}
        />
      </div>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <Input
          {...form.register("title")}
          className="text-2xl font-bold border-none px-0 shadow-none focus-visible:ring-0"
        />

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">
              Status
            </label>
            <Select
              onValueChange={(v) => v && form.setValue("status", v)}
              defaultValue={form.getValues("status")}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(STATUS_LABELS).map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">
              Priority
            </label>
            <Select
              onValueChange={(v) => v && form.setValue("priority", v)}
              defaultValue={form.getValues("priority")}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground">
            Description
          </label>
          <Textarea
            {...form.register("description")}
            className="min-h-[120px] resize-y"
            placeholder="Add a description..."
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground">
            Assignee
          </label>
          <Input
            {...form.register("assignee")}
            placeholder="Unassigned"
          />
        </div>

        <div className="flex items-center text-xs text-muted-foreground gap-2">
          <Calendar className="h-3 w-3" />
          <span>
            Created {new Date(issue.created_at).toLocaleDateString()}
          </span>
          {issue.updated_at !== issue.created_at && (
            <span>
              · Updated {new Date(issue.updated_at).toLocaleDateString()}
            </span>
          )}
        </div>

        <div className="flex gap-2">
          <Button type="submit" disabled={isPending}>
            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Save Changes
          </Button>
        </div>
      </form>
    </div>
  )
}
