import type {
  Provider,
  ProviderConfig,
  IngestOptions,
  IngestResult,
  SearchOptions,
  IndexingProgressCallback,
} from "../../types/provider"
import type { UnifiedSession } from "../../types/unified"
import { logger } from "../../utils/logger"

export class WazooProvider implements Provider {
  name = "wazoo"
  concurrency = {
    default: 10,
    ingest: 10,
    indexing: 10,
  }

  async initialize(config: ProviderConfig): Promise<void> {
    logger.info(`Initialized Wazoo provider with API key: ${config.apiKey ? "PRESENT" : "MISSING"}`)
  }

  async ingest(sessions: UnifiedSession[], options: IngestOptions): Promise<IngestResult> {
    logger.info(`Wazoo: Ingesting ${sessions.length} sessions to container ${options.containerTag}`)
    return { documentIds: sessions.map((s) => s.sessionId) }
  }

  async awaitIndexing(
    result: IngestResult,
    containerTag: string,
    onProgress?: IndexingProgressCallback
  ): Promise<void> {
    logger.info(`Wazoo: Awaiting indexing for ${result.documentIds.length} documents in ${containerTag}`)
    onProgress?.({
      completedIds: result.documentIds,
      failedIds: [],
      total: result.documentIds.length,
    })
  }

  async search(query: string, options: SearchOptions): Promise<unknown[]> {
    logger.info(`Wazoo: Searching for "${query}" in container ${options.containerTag}`)
    return []
  }

  async clear(containerTag: string): Promise<void> {
    logger.info(`Wazoo: Clearing container ${containerTag}`)
  }
}

export default WazooProvider
