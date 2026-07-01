import {
  Activity,
  ArrowRight,
  Bot,
  BrainCircuit,
  CheckCircle2,
  FileText,
  FolderOpen,
  Loader2,
  Network,
  Plus,
  RefreshCw,
  Settings2,
} from 'lucide-react'
import * as React from 'react'
import { useNavigate } from 'react-router-dom'

import { ExperimentLaunchModeDialog } from '@/components/projects/ExperimentLaunchModeDialog'
import { Button } from '@/components/ui/button'
import { listProjects, type Project } from '@/lib/api/projects'
import { cn } from '@/lib/utils'

type HealthSnapshot = {
  status?: string
  default_runner?: string
  runner?: string
  home?: string
  runtime_home?: string
}

const navItems = [
  { label: '科研任务', icon: BrainCircuit, active: true },
  { label: '智能体工作区', icon: Bot },
  { label: '研究图谱', icon: Network },
  { label: '文件与产物', icon: FileText },
  { label: '系统设置', icon: Settings2, href: '/settings/runtime' },
]

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value) ? (value as Record<string, unknown>) : {}
}

function formatUpdatedAt(value?: string | null) {
  if (!value) return '暂无记录'
  const parsed = new Date(value)
  if (Number.isNaN(parsed.getTime())) return value
  return new Intl.DateTimeFormat('zh-CN', {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(parsed)
}

function modeLabel(value: unknown) {
  const normalized = String(value || '').trim().toLowerCase()
  if (normalized === 'copilot') return '辅助模式'
  if (normalized === 'autonomous') return '自动研究模式'
  return '科研任务'
}

function statusLabel(value: unknown) {
  const normalized = String(value || '').trim().toLowerCase()
  if (!normalized) return '待处理'
  if (['running', 'active', 'working'].includes(normalized)) return '运行中'
  if (['done', 'complete', 'completed', 'archived'].includes(normalized)) return '已完成'
  if (['failed', 'error'].includes(normalized)) return '需处理'
  return normalized
}

function artifactCount(projects: Project[]) {
  return projects.reduce((total, project) => {
    const counts = asRecord(asRecord(project.settings).counts)
    const artifacts = Number(counts.artifacts ?? project.file_count ?? 0)
    return total + (Number.isFinite(artifacts) ? artifacts : 0)
  }, 0)
}

function runningProjectCount(projects: Project[]) {
  return projects.filter((project) => {
    const status = String(asRecord(project.settings).quest_status || '').trim().toLowerCase()
    return status && !['done', 'complete', 'completed', 'archived', 'idle'].includes(status)
  }).length
}

function DashboardShell(props: {
  children: React.ReactNode
  onNavigate: (href: string) => void
}) {
  return (
    <div className="min-h-screen bg-[#F6FAFB] text-[#102A33]">
      <div className="flex min-h-screen">
        <aside className="hidden w-[76px] shrink-0 border-r border-[#D7E7EA] bg-white/92 px-3 py-4 shadow-[1px_0_0_rgba(15,23,42,0.02)] lg:flex lg:flex-col lg:items-center">
          <button
            type="button"
            onClick={() => props.onNavigate('/')}
            className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#1C7796] text-sm font-bold tracking-[0.04em] text-white shadow-sm"
            aria-label="ResearchPilot"
          >
            RP
          </button>
          <nav className="mt-8 flex flex-1 flex-col items-center gap-2">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => item.href && props.onNavigate(item.href)}
                  className={cn(
                    'group relative flex h-11 w-11 items-center justify-center rounded-lg border text-[#5A737B] transition',
                    item.active
                      ? 'border-[#B8DDE2] bg-[#E7F5F6] text-[#1C7796]'
                      : 'border-transparent hover:border-[#D7E7EA] hover:bg-[#F6FAFB] hover:text-[#1C7796]'
                  )}
                  aria-label={item.label}
                >
                  <Icon className="h-5 w-5" />
                  <span className="pointer-events-none absolute left-[52px] top-1/2 z-20 hidden -translate-y-1/2 whitespace-nowrap rounded-md border border-[#D7E7EA] bg-white px-2.5 py-1 text-xs font-medium text-[#23424A] shadow-sm group-hover:block">
                    {item.label}
                  </span>
                </button>
              )
            })}
          </nav>
        </aside>
        <main className="min-w-0 flex-1">{props.children}</main>
      </div>
    </div>
  )
}

export function ResearchDashboardPage() {
  const navigate = useNavigate()
  const projectListRef = React.useRef<HTMLDivElement | null>(null)
  const [projects, setProjects] = React.useState<Project[]>([])
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)
  const [health, setHealth] = React.useState<HealthSnapshot | null>(null)
  const [healthError, setHealthError] = React.useState<string | null>(null)
  const [launchOpen, setLaunchOpen] = React.useState(false)

  const refresh = React.useCallback(() => {
    setLoading(true)
    void listProjects()
      .then((payload) => {
        setProjects(payload.items || [])
        setError(null)
      })
      .catch((caught) => {
        setError(caught instanceof Error ? caught.message : '项目列表加载失败。')
      })
      .finally(() => setLoading(false))

    void fetch('/api/health')
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        return response.json() as Promise<HealthSnapshot>
      })
      .then((payload) => {
        setHealth(payload)
        setHealthError(null)
      })
      .catch((caught) => {
        setHealth(null)
        setHealthError(caught instanceof Error ? caught.message : '无法读取运行状态')
      })
  }, [])

  React.useEffect(() => {
    refresh()
  }, [refresh])

  const latestProjects = React.useMemo(
    () =>
      [...projects]
        .sort((left, right) => new Date(right.updated_at || 0).getTime() - new Date(left.updated_at || 0).getTime())
        .slice(0, 6),
    [projects]
  )
  const latestUpdatedAt = latestProjects[0]?.updated_at
  const runner = health?.default_runner || health?.runner || latestProjects[0]?.agents?.[0]?.agent_engine || 'codex'
  const runtimeOk = String(health?.status || '').toLowerCase() === 'ok'
  const runningCount = runningProjectCount(projects)
  const totalArtifacts = artifactCount(projects)

  return (
    <DashboardShell onNavigate={navigate}>
      <div className="mx-auto flex min-h-screen w-full max-w-[1480px] flex-col px-4 py-4 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-4 border-b border-[#D7E7EA] pb-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#1C7796] text-sm font-bold tracking-[0.04em] text-white lg:hidden">
              RP
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl font-semibold tracking-tight text-[#102A33]">ResearchPilot</h1>
                <span className="rounded-md border border-[#B8DDE2] bg-[#E7F5F6] px-2.5 py-1 text-xs font-medium text-[#1C7796]">
                  应用性科研智能体平台
                </span>
              </div>
              <p className="mt-1 text-sm text-[#5A737B]">面向本地科研任务的智能体执行、实验管理与论文产物工作台。</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#D7E7EA] bg-white px-3 text-sm text-[#23424A]">
              {runtimeOk ? (
                <CheckCircle2 className="h-4 w-4 text-[#2BAE9F]" />
              ) : (
                <Activity className="h-4 w-4 text-[#D18A32]" />
              )}
              <span>{runtimeOk ? '运行正常' : healthError ? '状态待确认' : '正在检测'}</span>
            </div>
            <div className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#D7E7EA] bg-white px-3 text-sm text-[#23424A]">
              <Bot className="h-4 w-4 text-[#1C7796]" />
              <span>Runner: {runner}</span>
            </div>
            <Button
              variant="outline"
              className="h-9 rounded-lg border-[#D7E7EA] bg-white px-3 text-[#23424A] hover:bg-[#E7F5F6]"
              onClick={refresh}
            >
              <RefreshCw className="mr-2 h-4 w-4" />
              刷新
            </Button>
            <Button
              variant="outline"
              className="h-9 rounded-lg border-[#D7E7EA] bg-white px-3 text-[#23424A] hover:bg-[#E7F5F6]"
              onClick={() => navigate('/settings/runtime')}
            >
              <Settings2 className="mr-2 h-4 w-4" />
              设置
            </Button>
          </div>
        </header>

        <section className="grid gap-4 py-5 md:grid-cols-2 xl:grid-cols-4">
          {[
            { label: '科研任务', value: projects.length, hint: '本地项目仓库', icon: BrainCircuit },
            { label: '运行中任务', value: runningCount, hint: '智能体执行状态', icon: Activity },
            { label: '研究产物', value: totalArtifacts, hint: '文件、实验与论文材料', icon: FileText },
            { label: '最近更新', value: latestUpdatedAt ? formatUpdatedAt(latestUpdatedAt) : '暂无', hint: '项目工作区同步', icon: FolderOpen },
          ].map((item) => {
            const Icon = item.icon
            return (
              <div key={item.label} className="rounded-lg border border-[#D7E7EA] bg-white p-4 shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-medium text-[#5A737B]">{item.label}</div>
                    <div className="mt-2 text-2xl font-semibold text-[#102A33]">{item.value}</div>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E7F5F6] text-[#1C7796]">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <div className="mt-3 text-xs text-[#6B848C]">{item.hint}</div>
              </div>
            )
          })}
        </section>

        <section className="grid flex-1 gap-5 xl:grid-cols-[minmax(0,1.05fr)_minmax(340px,0.95fr)]">
          <div className="rounded-lg border border-[#D7E7EA] bg-white p-5 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h2 className="text-lg font-semibold text-[#102A33]">创建科研任务</h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-[#5A737B]">
                  从研究目标、参考资料、实验约束和预期产出开始，让智能体在本地项目工作区内推进分析、实验与论文材料整理。
                </p>
              </div>
              <Button className="h-10 rounded-lg bg-[#1C7796] px-4 text-white hover:bg-[#17657F]" onClick={() => setLaunchOpen(true)}>
                <Plus className="mr-2 h-4 w-4" />
                创建科研任务
              </Button>
            </div>

            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {[
                { title: '研究目标', body: '明确问题、假设、基线和成功标准。' },
                { title: '参考资料', body: '提供论文链接、代码仓库或本地资料路径。' },
                { title: '实验约束', body: '限定运行环境、时间预算、不可变条件。' },
                { title: '预期产出', body: '形成实验记录、结论摘要、论文草稿或复现实验材料。' },
              ].map((item) => (
                <div key={item.title} className="rounded-lg border border-[#E1ECEE] bg-[#F8FCFC] p-4">
                  <div className="text-sm font-semibold text-[#1C7796]">{item.title}</div>
                  <div className="mt-1 text-sm leading-6 text-[#5A737B]">{item.body}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-[#D7E7EA] bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-[#102A33]">打开已有项目</h2>
                <p className="mt-2 text-sm leading-6 text-[#5A737B]">继续查看智能体对话、执行轨迹、文件空间、研究记忆和产物。</p>
              </div>
              <Button
                variant="outline"
                className="h-10 rounded-lg border-[#D7E7EA] bg-white px-3 text-[#23424A] hover:bg-[#E7F5F6]"
                onClick={() => projectListRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
              >
                <FolderOpen className="mr-2 h-4 w-4" />
                项目列表
              </Button>
            </div>

            <div className="mt-5 space-y-3">
              {loading ? (
                <div className="flex h-36 items-center justify-center gap-2 rounded-lg border border-dashed border-[#D7E7EA] bg-[#F8FCFC] text-sm text-[#5A737B]">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  正在加载科研任务
                </div>
              ) : error ? (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
              ) : latestProjects.length === 0 ? (
                <div className="rounded-lg border border-dashed border-[#D7E7EA] bg-[#F8FCFC] px-4 py-8 text-center text-sm leading-6 text-[#5A737B]">
                  还没有科研任务。创建第一个任务后，这里会显示最近项目和执行状态。
                </div>
              ) : (
                latestProjects.slice(0, 3).map((project) => {
                  const settings = asRecord(project.settings)
                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => navigate(`/projects/${project.id}`)}
                      className="flex w-full items-center justify-between gap-4 rounded-lg border border-[#E1ECEE] bg-[#F8FCFC] px-4 py-3 text-left transition hover:border-[#B8DDE2] hover:bg-[#EEF8F8]"
                    >
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-[#102A33]">{project.name}</div>
                        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#6B848C]">
                          <span>{modeLabel(settings.workspace_mode)}</span>
                          <span>·</span>
                          <span>{statusLabel(settings.quest_status)}</span>
                          <span>·</span>
                          <span>{formatUpdatedAt(project.updated_at)}</span>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#1C7796]" />
                    </button>
                  )
                })
              )}
            </div>
          </div>
        </section>

        <section ref={projectListRef} className="mt-5 rounded-lg border border-[#D7E7EA] bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-[#102A33]">最近项目</h2>
              <p className="mt-1 text-sm text-[#5A737B]">每个科研任务对应一个本地 Git 项目仓库，工作区内保存对话、文件、实验和论文材料。</p>
            </div>
            <span className="text-xs text-[#6B848C]">共 {projects.length} 个项目</span>
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {latestProjects.length === 0 && !loading ? (
              <div className="rounded-lg border border-dashed border-[#D7E7EA] bg-[#F8FCFC] px-4 py-8 text-sm text-[#5A737B]">
                暂无项目记录。
              </div>
            ) : null}
            {latestProjects.map((project) => {
              const settings = asRecord(project.settings)
              const counts = asRecord(settings.counts)
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => navigate(`/projects/${project.id}`)}
                  className="rounded-lg border border-[#E1ECEE] bg-[#F8FCFC] p-4 text-left transition hover:border-[#B8DDE2] hover:bg-[#EEF8F8]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-[#102A33]">{project.name}</div>
                      <div className="mt-1 truncate text-xs text-[#6B848C]">{project.id}</div>
                    </div>
                    <span className="shrink-0 rounded-md border border-[#B8DDE2] bg-white px-2 py-1 text-xs text-[#1C7796]">
                      {modeLabel(settings.workspace_mode)}
                    </span>
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2 text-xs text-[#5A737B]">
                    <span className="rounded-md bg-white px-2 py-1.5">状态 {statusLabel(settings.quest_status)}</span>
                    <span className="rounded-md bg-white px-2 py-1.5">记忆 {Number(counts.memory_cards || 0)}</span>
                    <span className="rounded-md bg-white px-2 py-1.5">产物 {Number(counts.artifacts || project.file_count || 0)}</span>
                  </div>
                  <div className="mt-3 text-xs text-[#6B848C]">更新于 {formatUpdatedAt(project.updated_at)}</div>
                </button>
              )
            })}
          </div>
        </section>
      </div>

      <ExperimentLaunchModeDialog
        open={launchOpen}
        locale="zh"
        onClose={() => setLaunchOpen(false)}
        onSelectMode={(mode) => {
          setLaunchOpen(false)
          navigate(mode === 'copilot' ? '/projects/new/copilot' : '/projects/new/auto')
        }}
      />
    </DashboardShell>
  )
}

export default ResearchDashboardPage
