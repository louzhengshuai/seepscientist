import { ArrowLeft, Bot, Loader2 } from 'lucide-react'
import * as React from 'react'
import { useNavigate } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { client } from '@/lib/api'

export function CreateCopilotProjectPage() {
  const navigate = useNavigate()
  const [title, setTitle] = React.useState('')
  const [goal, setGoal] = React.useState('')
  const [creating, setCreating] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  const handleCreate = React.useCallback(async () => {
    const normalizedTitle = title.trim() || '新的辅助模式科研任务'
    const normalizedGoal = goal.trim() || normalizedTitle
    setCreating(true)
    setError(null)
    try {
      const result = await client.createQuestWithOptions({
        goal: normalizedGoal,
        title: normalizedTitle,
        source: 'web-react',
        auto_start: false,
        auto_bind_latest_connectors: false,
        startup_contract: {
          schema_version: 4,
          workspace_mode: 'copilot',
          decision_policy: 'user_gated',
          launch_mode: 'custom',
          custom_profile: 'freeform',
          launch_form_source: 'assistant_mode_manual',
          launch_form_recorded_at: new Date().toISOString(),
          launch_markdown: normalizedGoal,
          project_display: {
            template: 'blank',
            accent_color: 'mist',
            background_style: 'paper',
          },
        },
      })
      navigate(`/projects/${result.snapshot.quest_id}`)
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : '创建辅助模式科研任务失败。')
    } finally {
      setCreating(false)
    }
  }, [goal, navigate, title])

  return (
    <div className="min-h-screen bg-[#F6FAFB] px-4 py-6 text-[#102A33] sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-5xl flex-col">
        <header className="flex items-center justify-between border-b border-[#D7E7EA] pb-4">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 rounded-lg border border-[#D7E7EA] bg-white px-3 py-2 text-sm text-[#23424A] transition hover:bg-[#E7F5F6]"
          >
            <ArrowLeft className="h-4 w-4" />
            返回工作台
          </button>
          <div className="inline-flex items-center gap-2 rounded-lg border border-[#B8DDE2] bg-white px-3 py-2 text-sm text-[#1C7796]">
            <Bot className="h-4 w-4" />
            辅助模式
          </div>
        </header>

        <main className="grid flex-1 gap-5 py-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <section className="rounded-lg border border-[#D7E7EA] bg-white p-5 shadow-sm">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">创建辅助模式科研任务</h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#5A737B]">
                辅助模式不会自动开始执行，适合先创建一个本地科研任务工作区，再由你在智能体对话中逐步下达指令。
              </p>
            </div>

            <div className="mt-6 space-y-5">
              <label className="block">
                <span className="text-sm font-medium text-[#23424A]">任务名称</span>
                <Input
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="例如：基于某篇论文的实验复现与改进"
                  className="mt-2 h-11 rounded-lg border-[#D7E7EA]"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-[#23424A]">第一条研究指令</span>
                <Textarea
                  value={goal}
                  onChange={(event) => setGoal(event.target.value)}
                  placeholder="说明研究目标、已有资料、实验约束和你希望智能体先做什么。"
                  className="mt-2 min-h-[220px] rounded-lg border-[#D7E7EA] leading-7"
                />
              </label>
              {error ? (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
              ) : null}
              <div className="flex flex-wrap justify-end gap-3">
                <Button variant="outline" className="rounded-lg border-[#D7E7EA]" onClick={() => navigate('/')} disabled={creating}>
                  取消
                </Button>
                <Button className="rounded-lg bg-[#1C7796] text-white hover:bg-[#17657F]" onClick={handleCreate} disabled={creating}>
                  {creating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Bot className="mr-2 h-4 w-4" />}
                  创建并进入工作区
                </Button>
              </div>
            </div>
          </section>

          <aside className="rounded-lg border border-[#D7E7EA] bg-white p-5 shadow-sm">
            <h2 className="text-base font-semibold">适用场景</h2>
            <div className="mt-4 space-y-3 text-sm leading-6 text-[#5A737B]">
              <p>需要你持续决策、分阶段推进，或者只是想先整理文件和想法。</p>
              <p>进入工作区后，可继续使用智能体对话、文件空间、研究记忆、工作流和产物面板。</p>
            </div>
          </aside>
        </main>
      </div>
    </div>
  )
}

export default CreateCopilotProjectPage
