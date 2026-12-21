
import { content } from '../data/content'

export function getWordmarkSize() {
  const width =
    window.visualViewport?.width ??
    document.documentElement.clientWidth

  const nameWidthFactor = content.name.length * 0.78

  return Math.round(
    Math.min(84, width * 0.07, (width * 0.88) / nameWidthFactor),
  )
}
