import { createContext, useContext, useEffect, useMemo, useRef, type ReactNode } from 'react'

import { client } from '@/lib/api'
import { useUILanguageStore } from '@/lib/stores/ui-language'
import type { Locale } from '@/types'

function resolveLegacyLocale(value: string | null | undefined): Locale {
  return String(value || '').toLowerCase().startsWith('zh') ? 'zh' : 'en'
}

const messages = {
  en: {
    brand: 'ResearchPilot',
    projectsTitle: 'Home',
    docsTitle: 'Guide',
    settingsTitle: 'Settings',
    sharedApiHint: 'Web and TUI share the same daemon API and live event stream.',
    settingsHint: 'Edit runtime config, validate it, and keep the local daemon predictable.',
    searchPlaceholder: 'Search projects, project ids, branches, and notes…',
    navProjects: 'Home',
    navDocs: 'Guide',
    navSettings: 'Settings',
    landingEyebrow: 'Applied Research Agent',
    landingTitle: 'ResearchPilot',
    landingBody: 'ResearchPilot keeps each research task in a local Git-backed project workspace.',
    landingStart: 'Create Research Task',
    landingOpen: 'Open Project',
    landingDaemon: 'Daemon',
    landingShared: 'Shared with TUI',
    landingQuestCount: 'Research tasks',
    landingSceneTitle: 'Exploring Unknown Scientific Frontiers',
    landingMetricProjects: 'Project repos',
    landingMetricPending: 'Pending',
    landingMetricDaemon: 'Daemon',
    landingNodeLocal: 'Local optimum',
    landingNodeMid: 'Midpoint',
    landingNodeGlobal: 'Global optimum',
    openQuestTitle: 'Open Project',
    openQuestBody: 'Resume a local project and reopen its workspace.',
    openQuestSearchPlaceholder: 'Search by title, project id, branch, or notes…',
    openQuestEmpty: 'No matching projects.',
    openQuestNoProjects: 'No projects were found in the current ResearchPilot home.',
    openQuestCurrentHome: 'Current home',
    openQuestHomeHint: 'This list only shows projects stored under the active ResearchPilot home. If your projects live elsewhere, relaunch with `ds --home <path>`.',
    openQuestLatest: 'Latest',
    openQuestUpdated: 'Updated',
    openQuestPending: 'Pending',
    openQuestBranch: 'Branch',
    openQuestNoDescription: 'Open the workspace to continue.',
    openQuestDelete: 'Delete project',
    openQuestDeleteTitle: 'Delete project?',
    openQuestDeleteBody: 'This will permanently delete the project repo on disk. This cannot be undone.',
    openQuestDeleteConfirm: 'Delete',
    openQuestDeleteCancel: 'Cancel',
    heroTitle: 'Local research task workspaces',
    heroBody:
      'Open a project to keep the Codex stream alive in the browser, share the same backend session with the TUI, and inspect files, workflow, and artifacts in one place.',
    heroGuide:
      'Guide: sending a direct request from the projects page creates a new project repo; sending inside a bound project continues that project conversation.',
    createProject: 'New research task',
    createDialogTitle: 'Create research task',
    createDialogBody: 'Start from a research goal. ResearchPilot will create a project repository and open the workspace.',
    createProjectTitle: 'Task name',
    createProjectGoal: 'Research goal',
    createProjectAction: 'Create and open',
    cancel: 'Cancel',
    quickRequest: 'Direct request',
    quickRequestBody: 'No bound project yet? Send a request here and ResearchPilot will create a new project automatically.',
    quickRequestAction: 'Start task',
    openProject: 'Open workspace',
    emptyProjects: 'No projects yet. Start with a direct request or create a workspace card.',
    status: 'Status',
    branch: 'Branch',
    metric: 'Metric',
    updated: 'Updated',
    pending: 'Pending',
    files: 'File Space',
    memory: 'Research Memory',
    workflow: 'Workflow',
    graph: 'Research Graph',
    overview: 'Overview',
    copilot: 'Assistant Mode',
    activity: 'Execution Trace',
    directTab: 'Execution Trace',
    groupTab: 'Agent Chat',
    directTabHint: 'Shows tool work, artifacts, milestones, and conversation from the shared local runtime session.',
    groupTabHint: 'Shows only the conversation thread, like a focused agent chat surface.',
    toolActivity: 'Execution activity',
    toolActivityBody: 'Read, search, shell, and write operations surface here while the live stream stays attached.',
    showToolEffect: 'Show tool strip',
    hideToolEffect: 'Hide tool strip',
    toolLive: 'Live',
    toolDone: 'Done',
    toolLiveBody: 'This action is arriving from the same daemon session and updates in place while Codex is still working.',
    toolResultBody: 'This tool step has finished and stays pinned here until the next live tool event arrives.',
    showActivity: 'Show activity',
    hideActivity: 'Hide activity',
    jumpToLatest: 'Jump to latest',
    emptyCopilotTitle: 'Workspace is ready',
    emptyCopilotBody: 'The stream stays attached here. Ask for status, request a graph update, inspect execution traces, or continue the research task.',
    emptyGroupTitle: 'Agent chat is ready',
    emptyGroupBody: 'This view keeps only the dialogue thread. Switch to execution trace if you want tool work, artifacts, and run events.',
    activityBody: 'Recent runs, artifacts, decisions, and changed files from the same runtime session.',
    streamingNow: 'Streaming live…',
    copyCode: 'Copy',
    copiedCode: 'Copied',
    latestAssistant: 'Latest assistant reply',
    workspaceGuide: 'This workspace keeps the same local runtime session and streams updates continuously after the runner responds.',
    sameSession: 'Same daemon session as TUI',
    streamLive: 'Live stream attached',
    replyTarget: 'Reply target',
    composerPlaceholder: 'Continue this project, ask for a summary, or send /status, /graph, /summary …',
    commandHelp: 'Press Ctrl/Cmd + Enter to send.',
    openDocs: 'Open guide',
    openSettings: 'Open settings',
    loadProjectsFailed: 'Failed to load projects.',
    createFailed: 'Failed to create project.',
    deleteFailed: 'Failed to delete project.',
    loading: 'Loading…',
    recentArtifacts: 'Research artifacts',
    recentRuns: 'Recent runs',
    changedFiles: 'Changed files',
    guideCardTitle: 'Unified local surface',
    guideCardBody:
      'The project page, TUI, and connector feeds now read the same daemon events. Refreshing the page does not switch APIs.',
    projectNotFound: 'Project not found.',
    explorer: 'Explorer',
    documents: 'Documents',
    noDocuments: 'No documents yet.',
    noMemory: 'No research memory cards yet.',
    noArtifacts: 'No research artifacts yet.',
    noRuns: 'No runs yet.',
    noChangedFiles: 'No changed files yet.',
    noWorkflow: 'Workflow cards appear after the first meaningful run.',
    noExplorer: 'Project files will appear here after the project initializes.',
    workingTree: 'Working tree',
    suggestions: 'Suggestions',
    refresh: 'Refresh',
    send: 'Send',
    directRequestTitlePlaceholder: 'Optional title',
    directRequestGoalPlaceholder: 'Describe the research request or next objective…',
    projectGoalPlaceholder: 'Describe the project goal, hypothesis, or direct request…',
  },
  zh: {
    brand: 'ResearchPilot',
    projectsTitle: '首页',
    docsTitle: '说明',
    settingsTitle: '设置',
    sharedApiHint: 'Web 与 TUI 共用同一个 daemon API 与实时事件流。',
    settingsHint: '在这里编辑运行时配置、执行校验，并保持本地 daemon 行为可预测。',
    searchPlaceholder: '搜索项目、项目 ID、分支与状态说明…',
    navProjects: '首页',
    navDocs: '说明',
    navSettings: '设置',
    landingEyebrow: '应用性科研智能体',
    landingTitle: 'ResearchPilot',
    landingBody: 'ResearchPilot 将每个科研任务保存为本地 Git 支撑的项目工作区。',
    landingStart: '创建科研任务',
    landingOpen: '打开项目',
    landingDaemon: 'Daemon',
    landingShared: '与 TUI 共用',
    landingQuestCount: '科研任务',
    landingSceneTitle: '探索未知科学前沿',
    landingMetricProjects: '项目仓库',
    landingMetricPending: '待处理',
    landingMetricDaemon: 'Daemon',
    landingNodeLocal: '局部最优',
    landingNodeMid: '中段跃迁',
    landingNodeGlobal: '全局最优',
    openQuestTitle: '打开项目',
    openQuestBody: '恢复一个本地项目，并重新进入它的工作区。',
    openQuestSearchPlaceholder: '按标题、项目 ID、分支或状态搜索…',
    openQuestEmpty: '没有匹配的项目。',
    openQuestNoProjects: '当前 ResearchPilot home 下还没有任何项目。',
    openQuestCurrentHome: '当前 home',
    openQuestHomeHint: '这里只会显示当前 ResearchPilot home 下保存的项目；如果你的项目在别的目录里，请使用 `ds --home <path>` 重新启动。',
    openQuestLatest: '最近',
    openQuestUpdated: '更新于',
    openQuestPending: '待处理',
    openQuestBranch: '分支',
    openQuestNoDescription: '打开工作区后继续。',
    openQuestDelete: '删除项目',
    openQuestDeleteTitle: '确认删除项目？',
    openQuestDeleteBody: '这会永久删除本地项目仓库内容，且无法恢复。',
    openQuestDeleteConfirm: '删除',
    openQuestDeleteCancel: '取消',
    heroTitle: '本地优先的科研任务工作区',
    heroBody:
      '打开任意项目后，浏览器会持续保持 Codex 流式连接，并与 TUI 共用同一后端会话，同时查看文件、工作流与 artifact。',
    heroGuide:
      '指引：在项目首页直接发送请求，会自动创建新的项目仓库；在已绑定项目里发送，则会继续该项目会话。',
    createProject: '新建科研任务',
    createDialogTitle: '创建科研任务',
    createDialogBody: '从一个直接的研究目标开始。ResearchPilot 会创建项目仓库，并进入工作区。',
    createProjectTitle: '任务名称',
    createProjectGoal: '研究目标',
    createProjectAction: '创建并打开',
    cancel: '取消',
    quickRequest: '直接请求',
    quickRequestBody: '当前还没有绑定项目？在这里直接发送请求，ResearchPilot 会自动创建新的项目。',
    quickRequestAction: '开始任务',
    openProject: '打开工作区',
    emptyProjects: '暂时还没有项目。可以先直接发起请求，或点击工作区卡片创建。',
    status: '状态',
    branch: '分支',
    metric: '指标',
    updated: '更新于',
    pending: '待处理',
    files: '文件空间',
    memory: '研究记忆',
    workflow: '工作流',
    graph: '研究图谱',
    overview: '总览',
    copilot: '辅助模式',
    activity: '执行轨迹',
    directTab: '执行轨迹',
    groupTab: '智能体对话',
    directTabHint: '显示完整执行轨迹：工具调用、研究产物、里程碑，以及来自同一本地运行会话的对话流。',
    groupTabHint: '只显示对话线程本身，适合专注和智能体沟通。',
    toolActivity: '执行动态',
    toolActivityBody: '读取、搜索、命令行与写入等操作会在这里实时浮现，且与当前流式会话保持同步。',
    showToolEffect: '显示工具条',
    hideToolEffect: '隐藏工具条',
    toolLive: '进行中',
    toolDone: '已完成',
    toolLiveBody: '这个动作来自同一 daemon 会话，并会在 Codex 持续工作时原位刷新。',
    toolResultBody: '这个工具步骤已经完成，并会固定显示，直到下一次新的实时工具事件出现。',
    showActivity: '显示活动',
    hideActivity: '隐藏活动',
    jumpToLatest: '跳到最新',
    emptyCopilotTitle: '工作区已就绪',
    emptyCopilotBody: '这里会一直保持流式连接。你可以请求状态总结、图谱更新、查看执行轨迹，或继续当前科研任务。',
    emptyGroupTitle: '智能体对话已准备好',
    emptyGroupBody: '这里仅保留对话内容。如果你要查看工具过程、研究产物与运行事件，请切换到执行轨迹。',
    activityBody: '来自同一本地运行会话的最近运行、研究产物、待决策与变更文件。',
    streamingNow: '正在实时流式输出…',
    copyCode: '复制',
    copiedCode: '已复制',
    latestAssistant: '最近一次助手回复',
    workspaceGuide: '这个工作区会保持同一个本地运行会话，并在 runner 返回后持续流式显示更新。',
    sameSession: '与 TUI 共用同一 daemon 会话',
    streamLive: '实时流已连接',
    replyTarget: '回复目标',
    composerPlaceholder: '继续推进这个项目，或发送 /status、/graph、/summary …',
    commandHelp: '按 Ctrl/Cmd + Enter 发送。',
    openDocs: '打开说明',
    openSettings: '打开设置',
    loadProjectsFailed: '加载项目失败。',
    createFailed: '创建项目失败。',
    deleteFailed: '删除项目失败。',
    loading: '加载中…',
    recentArtifacts: '研究产物',
    recentRuns: '最近运行',
    changedFiles: '变更文件',
    guideCardTitle: '统一的本地交互面',
    guideCardBody:
      '项目页、TUI 与连接器消息流现在都读取同一个 daemon 事件面。即使刷新页面，也不会切换后端 API。',
    projectNotFound: '未找到项目。',
    explorer: '资源树',
    documents: '文档',
    noDocuments: '暂无文档。',
    noMemory: '暂无研究记忆卡片。',
    noArtifacts: '暂无研究产物。',
    noRuns: '暂无运行记录。',
    noChangedFiles: '暂无变更文件。',
    noWorkflow: '第一次有效运行后，这里会出现工作流卡片。',
    noExplorer: '项目初始化后，这里会出现项目文件。',
    workingTree: '工作树',
    suggestions: '快捷建议',
    refresh: '刷新',
    send: '发送',
    directRequestTitlePlaceholder: '可选标题',
    directRequestGoalPlaceholder: '描述研究请求或下一步目标…',
    projectGoalPlaceholder: '描述项目目标、假设，或直接请求内容…',
  },
} as const

type MessageKey = keyof typeof messages.en

type I18nValue = {
  locale: Locale
  toggleLocale: () => void
  t: (key: MessageKey) => string
}

const I18nContext = createContext<I18nValue | null>(null)

function resolveInitialLocale(): Locale {
  return 'en'
}

function resolveBrowserConfigLocale(): 'zh-CN' | 'en-US' {
  if (typeof navigator === 'undefined') {
    return 'en-US'
  }
  return navigator.language.toLowerCase().startsWith('zh') ? 'zh-CN' : 'en-US'
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const uiLanguage = useUILanguageStore((state) => state.language)
  const locale = resolveLegacyLocale(uiLanguage)
  const hydrated = useUILanguageStore((state) => state.hydrated)
  const hydrateFromPersistence = useUILanguageStore((state) => state.hydrateFromPersistence)
  const saveLanguagePreference = useUILanguageStore((state) => state.saveLanguagePreference)
  const bootstrapAttemptedRef = useRef(false)

  useEffect(() => {
    if (hydrated) return
    hydrateFromPersistence()
  }, [hydrateFromPersistence, hydrated])

  useEffect(() => {
    if (bootstrapAttemptedRef.current) {
      return
    }
    bootstrapAttemptedRef.current = true

    let cancelled = false

    async function bootstrapRuntimeLocale() {
      try {
        const targetLocale = resolveBrowserConfigLocale()
        const document = await client.configDocument('config')
        if (cancelled) {
          return
        }
        const structured =
          document.meta?.structured_config && typeof document.meta.structured_config === 'object'
            ? ({ ...(document.meta.structured_config as Record<string, unknown>) } as Record<string, unknown>)
            : null
        if (!structured) {
          return
        }
        const bootstrap =
          structured.bootstrap && typeof structured.bootstrap === 'object'
            ? ({ ...(structured.bootstrap as Record<string, unknown>) } as Record<string, unknown>)
            : {}
        const localeSource = String(bootstrap.locale_source || '').trim().toLowerCase()
        const browserInitialized = Boolean(bootstrap.locale_initialized_from_browser)
        if (localeSource === 'user' || browserInitialized) {
          return
        }
        const currentLocale = String(structured.default_locale || '').trim()
        if (localeSource === 'default' || !currentLocale || currentLocale !== targetLocale) {
          structured.default_locale = targetLocale
        }
        structured.bootstrap = {
          ...bootstrap,
          locale_source: 'browser',
          locale_initialized_from_browser: true,
          locale_initialized_at: new Date().toISOString(),
          locale_initialized_browser_locale: targetLocale,
        }
        await client.saveConfig('config', {
          structured,
          revision: document.revision,
        })
      } catch {
        // Locale bootstrap should never block the UI surface.
      }
    }

    void bootstrapRuntimeLocale()

    return () => {
      cancelled = true
    }
  }, [])

  const value = useMemo<I18nValue>(
    () => ({
      locale,
      toggleLocale: () => {
        void saveLanguagePreference(locale === 'zh' ? 'en' : 'zh')
      },
      t: (key) => messages[locale][key],
    }),
    [locale, saveLanguagePreference]
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const value = useContext(I18nContext)
  if (!value) {
    throw new Error('useI18n must be used within I18nProvider.')
  }
  return value
}
