/**
 * Type definitions for the agent module.
 */

export interface AgentMessage {
  role: 'user' | 'assistant'
  content: string
}

export interface AgentResponse {
  ok: true
  reply: string
  usage?: {
    input_tokens: number
    output_tokens: number
  }
}

export type AgentError =
  | { ok: false; error: string; kind?: 'rate_limit' | 'invalid_request' | 'upstream_failed' | 'unknown' }

export function isAgentError(x: unknown): x is AgentError {
  return (
    typeof x === 'object' &&
    x !== null &&
    'ok' in x &&
    (x as { ok: unknown }).ok === false
  )
}
