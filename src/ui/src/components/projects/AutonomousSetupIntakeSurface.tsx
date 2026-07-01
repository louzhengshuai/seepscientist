import * as React from 'react'
import { ArrowUpRight, Sparkles, X } from 'lucide-react'

import { QuestCopilotComposer } from '@/components/workspace/QuestCopilotComposer'
import { Button } from '@/components/ui/button'
import type { QuestMessageAttachmentDraft } from '@/lib/hooks/useQuestMessageAttachments'
import { cn } from '@/lib/utils'

type AutonomousSetupIntakeSurfaceProps = {
  locale: 'en' | 'zh'
  assistantLabel?: string | null
  value: string
  onValueChange: (value: string) => void
  attachments: QuestMessageAttachmentDraft[]
  onQueueFiles: (files: File[]) => void
  onRemoveAttachment: (draftId: string) => void
  onSubmit: () => Promise<void> | void
  submitting?: boolean
  error?: string | null
  onSwitchToForm: () => void
  onSwitchToCopilot: () => void
  onOpenReferenceTasks?: () => void
  onClose?: () => void
}

function copy(locale: 'en' | 'zh') {
  return locale === 'zh'
    ? {
        title: '创建科研任务',
        body:
          '描述研究目标、参考资料、实验约束和预期产出；可以把论文、代码、数据或评审意见一起拖入。系统会先整理启动计划，再进入科研任务工作区。',
        placeholder:
          '任务名称：\n研究目标：我想基于这篇论文和已有代码复现实验，并继续优化方法。\n参考资料/论文链接：\n实验约束：1 张 GPU，最多运行 24 小时；数据需要保密。\n预期产出：可信复现实验、改进实验记录、分析图表和论文草稿材料。',
        sendLabel: '生成启动计划',
        stopLabel: '停止',
        enterHint: '拖入文件 · Enter 发送 · Shift+Enter 换行',
        assistantLabel: '启动助手只做任务整理，不会在确认前开始研究执行',
        manualAutonomous: '填写完整表单',
        manualCopilot: '进入辅助模式',
        benchText: '浏览参考任务',
        closeLabel: '关闭',
      }
    : {
        title: 'Create Research Task',
        body:
          'Describe the goal, references, constraints, and expected outputs. Drop in papers, code, data, or review notes. The system prepares a launch plan before opening the task workspace.',
        placeholder:
          'Task name:\nResearch goal: reproduce the experiment from this paper and existing repo, then improve the method.\nReferences / paper links:\nConstraints: 1 GPU, up to 24 hours; data must stay private.\nExpected outputs: trusted reproduction, improved experiment log, figures, and paper draft material.',
        sendLabel: 'Generate launch plan',
        stopLabel: 'Stop',
        enterHint: 'Drop files · Enter to send · Shift+Enter for newline',
        assistantLabel: 'The launch assistant only prepares the task. It will not start research execution before confirmation.',
        manualAutonomous: 'Open full form',
        manualCopilot: 'Assistant mode',
        benchText: 'Browse reference tasks',
        closeLabel: 'Close',
      }
}

export function AutonomousSetupIntakeSurface(props: AutonomousSetupIntakeSurfaceProps) {
  const t = copy(props.locale)

  return (
    <div
      className="relative flex h-full min-h-0 flex-col overflow-hidden bg-[#F6FAFB]"
      data-onboarding-id="start-research-intake"
    >
      <div className="absolute right-4 top-4 z-20">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="rounded-lg bg-white/80"
          onClick={props.onClose}
          aria-label={t.closeLabel}
          data-onboarding-id="start-research-close"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="feed-scrollbar modal-scrollbar relative z-10 min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-8 sm:py-8">
        <div className="mx-auto flex min-h-full w-full max-w-6xl flex-col justify-start gap-5 pt-10 sm:justify-center sm:gap-7 sm:pt-0">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-2 rounded-md border border-[#B8DDE2] bg-white px-3 py-1 text-[11px] font-medium uppercase tracking-[0.08em] text-[#1C7796]">
                <Sparkles className="h-3.5 w-3.5" />
                ResearchPilot
              </div>
              <h1 className="mt-4 max-w-3xl text-[30px] font-semibold leading-tight text-[#102A33] sm:text-4xl">
                {t.title}
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#5A737B] sm:text-[15px]">
                {t.body}
              </p>
              <p className="mt-2 text-xs leading-5 text-[#6B848C]">
                {props.assistantLabel || t.assistantLabel}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2 sm:justify-end">
              <Button type="button" variant="outline" className="w-full rounded-lg bg-white sm:w-auto" onClick={props.onSwitchToCopilot}>
                <ArrowUpRight className="mr-1.5 h-4 w-4" />
                {t.manualCopilot}
              </Button>
              <Button
                type="button"
                variant="secondary"
                className="w-full rounded-lg sm:w-auto"
                onClick={props.onSwitchToForm}
                data-onboarding-id="start-research-intake-form"
              >
                {t.manualAutonomous}
              </Button>
            </div>
          </div>

          <div
            className={cn(
              'mx-auto w-full rounded-lg border border-[#D7E7EA] bg-white p-3 shadow-sm sm:p-5',
              props.error && 'border-[rgba(154,27,27,0.24)]'
            )}
          >
            <QuestCopilotComposer
              value={props.value}
              onValueChange={props.onValueChange}
              onSubmit={props.onSubmit}
              submitting={props.submitting}
              placeholder={t.placeholder}
              enterHint={t.enterHint}
              sendLabel={t.sendLabel}
              stopLabel={t.stopLabel}
              attachments={props.attachments}
              onQueueFiles={props.onQueueFiles}
              onRemoveAttachment={props.onRemoveAttachment}
              shellClassName="rounded-lg bg-[#F8FCFC] shadow-sm"
              textareaClassName="min-h-[170px] px-4 pt-4 pb-16 text-[14px] leading-7 sm:min-h-[320px] sm:px-5 sm:pt-5 sm:text-[15px] lg:min-h-[360px]"
            />
            {props.error ? (
              <div className="px-1 pt-3 text-sm text-[var(--function-error)]">{props.error}</div>
            ) : null}
          </div>

          {props.onOpenReferenceTasks ? (
          <div className="mx-auto flex w-full max-w-3xl items-center justify-center text-center text-sm leading-6 text-[#5A737B]">
            <button
              type="button"
              className="inline-flex max-w-full items-center gap-1.5 rounded-lg border border-[#D7E7EA] bg-white px-4 py-2 text-[#23424A] transition hover:bg-[#E7F5F6]"
              onClick={props.onOpenReferenceTasks}
            >
              {t.benchText}
            </button>
          </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export default AutonomousSetupIntakeSurface
