import { ChevronRight } from 'lucide-react'

import { OverlayDialog } from '@/components/home/OverlayDialog'
import { LAUNCH_DIALOG_SHELL_CLASS, LaunchModeIllustration, type LaunchModeKind } from '@/components/projects/LaunchModeVisuals'
import { cn } from '@/lib/utils'

type ExperimentLaunchModeDialogProps = {
  open: boolean
  locale?: string
  onClose: () => void
  onSelectMode: (mode: 'copilot' | 'autonomous') => void
}

const copy = {
  en: {
    title: 'Choose research task mode',
    body: 'ResearchPilot creates a local project workspace for the selected mode.',
    copilot: {
      hero: 'Assistant Mode',
      title: 'Create a quiet workspace that waits for your first instruction.',
      cta: 'Enter Assistant Mode',
      badge: 'Fast',
    },
    autonomous: {
      hero: 'Auto Research',
      title: 'Start a research agent that plans, executes, and records progress inside the workspace.',
      note: 'Recommended for applied research tasks with clear goals, references, constraints, and expected outputs.',
      cta: 'Create Research Task',
      badge: 'Recommended',
    },
  },
  zh: {
    title: '选择科研任务模式',
    body: 'ResearchPilot 会为当前模式创建一个本地科研任务工作区。',
    copilot: {
      hero: '辅助模式',
      title: '创建一个安静待命的工作区，由你发送第一条研究指令。',
      cta: '进入辅助模式',
      badge: '快速',
    },
    autonomous: {
      hero: '自动研究模式',
      title: '启动会规划、执行并记录进度的科研智能体。',
      note: '推荐用于目标、参考资料、实验约束和预期产出较明确的应用性科研任务。',
      cta: '创建科研任务',
      badge: '推荐',
    },
  },
} as const

function ModeChoiceCard(props: {
  mode: LaunchModeKind
  hero: string
  title: string
  note?: string
  cta: string
  badge?: string
  onClick: () => void
  onboardingId?: string
}) {
  const isCopilot = props.mode === 'copilot'

  return (
    <button
      type="button"
      onClick={props.onClick}
      data-onboarding-id={props.onboardingId}
      className={cn(
        'group w-full overflow-hidden rounded-lg border text-left transition duration-200',
        'shadow-[0_24px_80px_-54px_rgba(42,38,33,0.24)] backdrop-blur-xl',
        isCopilot
          ? 'border-[rgba(187,158,136,0.16)] bg-[rgba(255,249,243,0.92)] hover:border-[rgba(173,142,118,0.32)]'
          : 'border-[rgba(122,148,159,0.18)] bg-[rgba(247,250,251,0.94)] hover:border-[rgba(103,132,145,0.32)] hover:shadow-[0_28px_90px_-54px_rgba(66,95,110,0.22)]'
      )}
    >
      <div className="relative h-[200px] overflow-hidden">
        <LaunchModeIllustration mode={props.mode} className="h-full w-full rounded-none" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02)_42%,rgba(20,20,20,0.14)_100%)]" />
        {props.badge ? (
          <div className="absolute right-5 top-5 inline-flex rounded-md border border-white/45 bg-white/70 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#2D2A26] shadow-[0_12px_30px_-20px_rgba(0,0,0,0.2)] backdrop-blur-md">
            {props.badge}
          </div>
        ) : null}
        <div className="absolute inset-x-6 bottom-7">
          <div className={cn(
            'text-[34px] font-semibold tracking-tight text-[#2D2A26] drop-shadow-[0_10px_24px_rgba(255,255,255,0.22)] sm:text-[40px]',
            props.hero.length > 10 && 'sm:text-[34px]'
          )}>
            {props.hero}
          </div>
        </div>
      </div>

      <div className="bg-white/92 px-6 py-5">
        <div className="text-lg font-semibold tracking-tight text-[#2D2A26]">
          {props.title}
        </div>
        {props.note ? (
          <div className="mt-2 text-xs leading-5 text-[#8D867C]">
            {props.note}
          </div>
        ) : null}
        <div
          className={cn(
            'mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition',
            isCopilot
              ? 'bg-[rgba(45,42,38,0.92)] text-white group-hover:bg-[rgba(45,42,38,1)]'
              : 'bg-[rgba(28,40,46,0.95)] text-white group-hover:bg-[rgba(28,40,46,1)]'
          )}
        >
          <span>{props.cta}</span>
          <ChevronRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
        </div>
      </div>
    </button>
  )
}

export function ExperimentLaunchModeDialog({
  open,
  locale,
  onClose,
  onSelectMode,
}: ExperimentLaunchModeDialogProps) {
  const t = String(locale || '').startsWith('zh') ? copy.zh : copy.en

  return (
    <OverlayDialog
      open={open}
      title={t.title}
      description={t.body}
      onClose={onClose}
      dataOnboardingId="experiment-launch-dialog"
      closeButtonDataOnboardingId="experiment-launch-close"
      className={cn(LAUNCH_DIALOG_SHELL_CLASS, 'h-auto lg:max-h-[78svh]')}
    >
      <div className="feed-scrollbar h-full min-h-0 overflow-y-auto p-4 sm:p-6 lg:p-7">
        <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
          <ModeChoiceCard
            mode="copilot"
            hero={t.copilot.hero}
            title={t.copilot.title}
            cta={t.copilot.cta}
            badge={t.copilot.badge}
            onboardingId="launch-mode-copilot-card"
            onClick={() => onSelectMode('copilot')}
          />
          <ModeChoiceCard
            mode="autonomous"
            hero={t.autonomous.hero}
            title={t.autonomous.title}
            note={t.autonomous.note}
            cta={t.autonomous.cta}
            badge={t.autonomous.badge}
            onboardingId="launch-mode-autonomous-card"
            onClick={() => onSelectMode('autonomous')}
          />
        </div>
      </div>
    </OverlayDialog>
  )
}

export default ExperimentLaunchModeDialog
