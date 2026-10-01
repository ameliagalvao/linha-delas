export function extractStitchCount(instruction: string): number | null {
  const match = instruction
    .trim()
    .match(/\((\d+)\)\s*[.!]?\s*$/)

  if (!match) {
    return null
  }

  return Number(match[1])
}