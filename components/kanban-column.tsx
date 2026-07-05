"use client"

import type { Issue, Status } from "@/types"
import { STATUS_LABELS } from "@/types"
import { IssueCard } from "@/components/issue-card"
import { EmptyState } from "@/components/empty-state"
import { cn } from "@/lib/utils"

interface KanbanColumnProps {
  status: Status
  issues: Issue[]
  onDragStart: (e: React.DragEvent, issue: Issue) => void
  onDragOver: (e: React.DragEvent) => void
  onDrop: (e: React.DragEvent, status: Status) => void
}

const columnStyles: Record<Status, string> = {
  todo: "border-t-amber-400",
  in_progress: "border-t-blue-400",
  done: "border-t-emerald-400",
}

export function KanbanColumn({
  status,
  issues,
  onDragStart,
  onDragOver,
  onDrop,
}: KanbanColumnProps) {
  return (
    <div
      className={cn(
        "flex flex-col min-w-[280px] flex-1 rounded-xl border-t-4 bg-muted/30 p-3",
        columnStyles[status]
      )}
      onDragOver={onDragOver}
      onDrop={(e) => onDrop(e, status)}
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-sm">{STATUS_LABELS[status]}</h3>
        <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
          {issues.length}
        </span>
      </div>

      <div className="flex flex-col gap-2 min-h-[200px]">
        {issues.length === 0 ? (
          <EmptyState
            title="No issues"
            description="Drag issues here or create a new one."
          />
        ) : (
          issues.map((issue) => (
            <IssueCard
              key={issue.id}
              issue={issue}
              onDragStart={onDragStart}
            />
          ))
        )}
      </div>
    </div>
  )
}
