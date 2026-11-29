import { existsSync } from 'node:fs'
import path from 'node:path'

export function isResumeAvailable() {
  return existsSync(path.join(process.cwd(), 'public', 'resume.pdf'))
}
