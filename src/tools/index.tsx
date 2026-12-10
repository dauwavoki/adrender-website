import type { ComponentType } from 'react'

/**
 * One React component per tool, keyed by the slug in src/data/tools.json.
 * To add a tool: write src/tools/<Name>.tsx, register it here, and add its entry to tools.json
 * (start with "review": true).
 */
export const TOOL_COMPONENTS: Record<string, ComponentType> = {}
