"use client"

import Link from "next/link"
import { GripVertical } from "lucide-react"
import type { Issue } from "@/types"
import { StatusBadge } from "@/components/status-badge"
import { PriorityBadge } from "@/components/priority-badge"

interface IssueCardProps {
  issue: Issue
  onDragStart?: (e: React.DragEvent, issue: Issue) => void
}

export function IssueCard({ issue, onDragStart }: IssueCardProps) {
  return (
    <Link href={`/issues/${issue.id}`}>
      <div
        draggable
        onDragStart={(e) => onDragStart?.(e, issue)}
        className="group rounded-xl border bg-card p-3 transition-all hover:shadow-md hover:border-primary/30 cursor-pointer"
      >
        <div className="flex items-start gap-2">
          <div className="mt-0.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
            <GripVertical className="h-4 w-4" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium leading-snug line-clamp-2">
              {issue.title}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <StatusBadge status={issue.status} />
              <PriorityBadge priority={issue.priority} />
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
