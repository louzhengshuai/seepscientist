import type {
  BaselineComparePayload,
  ExplorerPayload,
  GitBranchesPayload,
  GitComparePayload,
  GitDiffPayload,
  MemoryCard,
  MetricsTimelinePayload,
  OpenDocumentPayload,
  QuestDocument,
  QuestStageField,
  QuestStageViewPayload,
} from '@/types'
import type { FileAPIResponse, FileNode, FileTreeResponse } from '@/lib/types/file'
import type {
  LabAgentInstance,
  LabListResponse,
  LabMemoryListResponse,
  LabPaper,
  LabQuestEventListResponse,
  LabQuestGraphResponse,
  LabQuestLayoutResponse,
} from '@/lib/api/lab'

export function isDemoFileId(_fileId: string | null | undefined) {
  return false
}

export function isDemoDocumentId(_documentId: string | null | undefined) {
  return false
}

export function isDemoQuestPathDocumentId(_documentId: string | null | undefined) {
  return false
}

export function resolveDemoScenario(_projectId: string) {
  return null
}

export function buildDemoFileTree(_projectId: string): FileTreeResponse | null {
  return null
}

export function getDemoFileContent(_fileId: string): string | null {
  return null
}

export function getDemoFile(_fileId: string): FileAPIResponse | null {
  return null
}

export function listDemoDocuments(_projectId: string): QuestDocument[] | null {
  return null
}

export function openDemoDocument(_projectId: string, _documentId: string): OpenDocumentPayload | null {
  return null
}

export function openDemoDocumentAsFileNode(_projectId: string, _documentId: string): FileNode | null {
  return null
}

export function listDemoMemory(_projectId: string): MemoryCard[] | null {
  return null
}

export function getDemoMetricsTimeline(_projectId: string): MetricsTimelinePayload | null {
  return null
}

export function getDemoBaselineCompare(_projectId: string): BaselineComparePayload | null {
  return null
}

export function getDemoGitBranches(_projectId: string): GitBranchesPayload | null {
  return null
}

export function getDemoExplorerPayload(_projectId: string): ExplorerPayload | null {
  return null
}

export function getDemoGitCompare(_projectId: string, _base: string, _head: string): GitComparePayload | null {
  return null
}

export function getDemoGitDiffFile(
  _projectId: string,
  _base: string,
  _head: string,
  _path: string
): GitDiffPayload | null {
  return null
}

export function getDemoStageView(
  _projectId: string,
  _fields?: QuestStageField[] | { fields?: QuestStageField[] | null } | null
): QuestStageViewPayload | null {
  return null
}

export function getDemoLabQuestGraph(
  _projectId: string,
  _params?: { view?: 'branch' | 'event' | 'stage' }
): LabQuestGraphResponse | null {
  return null
}

export function listDemoLabQuestEvents(
  _projectId: string,
  _params?: { limit?: number }
): LabQuestEventListResponse | null {
  return null
}

export function listDemoLabMemory(_projectId: string): LabMemoryListResponse | null {
  return null
}

export function listDemoLabAgents(_projectId: string): LabListResponse<LabAgentInstance> | null {
  return null
}

export function listDemoLabPapers(_projectId: string): LabListResponse<LabPaper> | null {
  return null
}

export function getDemoLabLayout(_projectId: string): LabQuestLayoutResponse | null {
  return null
}

export function saveDemoLabLayout(_projectId: string, layoutJson: Record<string, unknown>): LabQuestLayoutResponse {
  return {
    layout_json: layoutJson,
    updated_at: new Date().toISOString(),
  }
}
