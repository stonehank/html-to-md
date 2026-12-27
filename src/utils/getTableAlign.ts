type AlignKeys = 'center' | 'left' | 'right' | 'start' | 'end'

export function getColSpan(cell: string) {
  const match = cell.match(/^[^>]*?\scolspan\s*=\s*["']?(\d+)(?=["'\s>])/i)
  return match ? Math.min(Number(match[1]) || 1, 1000) : 1
}

export function getTableColumns(str: string) {
  const firstRow = str.split('</tr>', 1)[0]
  const cells = firstRow.match(/<t[dh]\b[^>]*>/gi) || []
  const columns: string[] = []
  cells.forEach((cell) => {
    const span = getColSpan(cell)
    for (let i = 0; i < span; i++) columns.push(cell)
  })
  return columns
}

function getTableAlign(str: string, tableColumnCount: number) {
  const alignObj = {
    _default_: '---|',
    center: ':---:|',
    left: ':---|',
    right: '---:|',
    start: ':---|',
    end: '---:|',
  }
  const columns = getTableColumns(str)
  return Array.from({ length: tableColumnCount }, (_, i) => {
    const s = columns[i] || ''
    const alignMatch = s.match(
      /align\s*=\s*['"]\s*(center|left|right|start|end)/
    )
    const styleMatch = s.match(
      /text-align\s*:\s*(center|left|right|start|end)/
    )
    const match = styleMatch || alignMatch
    return match ? alignObj[match[1] as AlignKeys] : alignObj._default_
  })
}
export default getTableAlign
