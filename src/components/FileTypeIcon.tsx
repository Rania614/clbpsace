import { Database, File, FileCode, FileImage, FileSpreadsheet, FileText } from 'lucide-react'
import { cn } from '@/lib/cn'

type FileKind = 'pdf' | 'document' | 'database' | 'spreadsheet' | 'image' | 'code' | 'other'

const kindStyles: Record<FileKind, { Icon: typeof File; color: string }> = {
  pdf: { Icon: FileText, color: 'text-danger-500' },
  document: { Icon: FileText, color: 'text-primary-500' },
  database: { Icon: Database, color: 'text-primary-500' },
  spreadsheet: { Icon: FileSpreadsheet, color: 'text-success-500' },
  image: { Icon: FileImage, color: 'text-violet-500' },
  code: { Icon: FileCode, color: 'text-heading' },
  other: { Icon: File, color: 'text-subtle' },
}

const kindByExtension: Record<string, FileKind> = {
  pdf: 'pdf',
  doc: 'document',
  docx: 'document',
  txt: 'document',
  md: 'document',
  sql: 'database',
  xls: 'spreadsheet',
  xlsx: 'spreadsheet',
  csv: 'spreadsheet',
  png: 'image',
  jpg: 'image',
  jpeg: 'image',
  webp: 'image',
  gif: 'image',
  svg: 'image',
  fig: 'image',
  js: 'code',
  jsx: 'code',
  ts: 'code',
  tsx: 'code',
  json: 'code',
  html: 'code',
  css: 'code',
  php: 'code',
  py: 'code',
}

function kindFromMime(mimeType: string): FileKind {
  if (mimeType === 'application/pdf') return 'pdf'
  if (mimeType.startsWith('image/')) return 'image'
  if (mimeType.includes('spreadsheet') || mimeType.includes('csv')) return 'spreadsheet'
  if (mimeType.includes('sql')) return 'database'
  if (mimeType.startsWith('text/') || mimeType.includes('word')) return 'document'
  return 'other'
}

function getKind(fileName: string, mimeType?: string): FileKind {
  const extension = fileName.includes('.') ? fileName.split('.').pop()!.toLowerCase() : ''
  return kindByExtension[extension] ?? (mimeType ? kindFromMime(mimeType) : 'other')
}

interface FileTypeIconProps {
  fileName: string
  mimeType?: string
  className?: string
}

export function FileTypeIcon({ fileName, mimeType, className }: FileTypeIconProps) {
  const { Icon, color } = kindStyles[getKind(fileName, mimeType)]
  return <Icon aria-hidden className={cn('size-6 shrink-0', color, className)} />
}
