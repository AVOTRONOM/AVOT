/**
 * @avotronom/agent — public API
 *
 * Currently exports the system prompt and types used by the live
 * deployment. When the agent moves to a TS backend (post-Module 01),
 * this package will gain runtime helpers.
 */

export { AVOTRONOM_SYSTEM_PROMPT, SYSTEM_PROMPT_VERSION } from './system-prompt.js'
export type { AgentMessage, AgentResponse, AgentError } from './types.js'
export { isAgentError } from './types.js'
