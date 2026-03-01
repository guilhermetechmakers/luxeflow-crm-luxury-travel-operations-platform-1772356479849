import { useState } from 'react'
import {
  File, FileImage, FileText, FolderOpen,
  Plus, Search, Upload,
} from 'lucide-react'
import { cn, formatDate } from '@/lib/utils'

type DocCategory = 'all' | 'passports' | 'contracts' | 'media' | 'other'

interface Document {
  id: string
  name: string
  category: DocCategory
  type: 'pdf' | 'image' | 'doc' | 'other'
  size: string
  uploadedAt: string
  clientName?: string
}

const documents: Document[] = [
  { id: 'd1', name: 'Ashworth_Passport.pdf', category: 'passports', type: 'pdf', size: '2.4 MB', uploadedAt: '2026-01-10', clientName: 'Victoria Ashworth' },
  { id: 'd2', name: 'Muller_Family_Passports.pdf', category: 'passports', type: 'pdf', size: '5.1 MB', uploadedAt: '2025-12-15', clientName: 'Robert & Elena Muller' },
  { id: 'd3', name: 'Soneva_Fushi_Contract_2026.pdf', category: 'contracts', type: 'pdf', size: '1.8 MB', uploadedAt: '2026-01-05' },
  { id: 'd4', name: 'Alpina_Gstaad_Agreement.pdf', category: 'contracts', type: 'pdf', size: '2.2 MB', uploadedAt: '2025-11-20' },
  { id: 'd5', name: 'Cheval_Blanc_Partnership.pdf', category: 'contracts', type: 'pdf', size: '3.1 MB', uploadedAt: '2025-10-01' },
  { id: 'd6', name: 'Maldives_Resort_Photos.zip', category: 'media', type: 'image', size: '45.2 MB', uploadedAt: '2026-02-15' },
  { id: 'd7', name: 'Client_Welcome_Template.docx', category: 'other', type: 'doc', size: '890 KB', uploadedAt: '2026-01-20' },
  { id: 'd8', name: 'Al-Rashid_Dietary_Preferences.pdf', category: 'other', type: 'pdf', size: '156 KB', uploadedAt: '2026-02-15', clientName: 'Mohammed Al-Rashid' },
  { id: 'd9', name: 'Dubois_Travel_Insurance.pdf', category: 'other', type: 'pdf', size: '1.1 MB', uploadedAt: '2025-11-10', clientName: 'Pierre & Claire Dubois' },
  { id: 'd10', name: 'Resort_Brochure_Spring2026.pdf', category: 'media', type: 'pdf', size: '12.4 MB', uploadedAt: '2026-02-01' },
  { id: 'd11', name: 'Tanaka_Passport_Scan.pdf', category: 'passports', type: 'pdf', size: '1.9 MB', uploadedAt: '2026-02-20', clientName: 'Hiroshi Tanaka' },
  { id: 'd12', name: 'Commission_Agreement_Template.docx', category: 'contracts', type: 'doc', size: '420 KB', uploadedAt: '2025-09-15' },
]

const typeIcons: Record<Document['type'], typeof File> = {
  pdf: FileText,
  image: FileImage,
  doc: File,
  other: File,
}

const typeColors: Record<Document['type'], string> = {
  pdf: 'bg-destructive/10 text-destructive',
  image: 'bg-primary/10 text-primary',
  doc: 'bg-gold/10 text-gold',
  other: 'bg-muted text-muted-foreground',
}

const categoryLabels: Record<DocCategory, string> = {
  all: 'All Documents',
  passports: 'Passports',
  contracts: 'Contracts',
  media: 'Media',
  other: 'Other',
}

export default function DocumentsPage() {
  const [activeCategory, setActiveCategory] = useState<DocCategory>('all')
  const [search, setSearch] = useState('')
  const [isDragOver, setIsDragOver] = useState(false)

  const filtered = documents.filter((doc) => {
    const matchesCategory = activeCategory === 'all' || doc.category === activeCategory
    const matchesSearch =
      search === '' ||
      doc.name.toLowerCase().includes(search.toLowerCase()) ||
      (doc.clientName?.toLowerCase().includes(search.toLowerCase()) ?? false)
    return matchesCategory && matchesSearch
  })

  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="section-title">Documents &amp; Media</h1>
          <p className="text-sm text-muted-foreground">
            {documents.length} documents &middot; Manage files, contracts, and media.
          </p>
        </div>
        <button className="btn-primary text-sm">
          <Plus className="h-4 w-4" />
          Upload
        </button>
      </div>

      {/* Category Tabs + Search */}
      <div className="flex flex-col sm:flex-row gap-3 animate-fade-in">
        <div className="flex gap-1 overflow-x-auto">
          {(Object.keys(categoryLabels) as DocCategory[]).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                'rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 whitespace-nowrap',
                activeCategory === cat
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-foreground hover:bg-muted'
              )}
            >
              {categoryLabels[cat]}
            </button>
          ))}
        </div>
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search documents..."
            className="input-base pl-10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Upload Drop Zone */}
      <div
        className={cn(
          'border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200',
          isDragOver
            ? 'border-primary bg-primary/5'
            : 'border-border hover:border-primary/30 hover:bg-secondary/30'
        )}
        onDragOver={(e) => {
          e.preventDefault()
          setIsDragOver(true)
        }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={(e) => {
          e.preventDefault()
          setIsDragOver(false)
        }}
      >
        <Upload className={cn('h-10 w-10 mx-auto mb-3', isDragOver ? 'text-primary' : 'text-muted-foreground')} />
        <p className="text-sm text-foreground font-medium mb-1">
          Drag and drop files here
        </p>
        <p className="text-xs text-muted-foreground">
          or click the Upload button above. Supports PDF, DOCX, images, and ZIP files.
        </p>
      </div>

      {/* Documents Grid */}
      {filtered.length === 0 ? (
        <div className="card-base py-16 text-center animate-fade-in">
          <FolderOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-sans text-lg font-semibold text-foreground mb-2">
            No documents found
          </h3>
          <p className="text-muted-foreground mb-4">
            {search
              ? 'Try adjusting your search or category filter.'
              : 'Upload your first document to get started.'}
          </p>
          <button className="btn-primary text-sm mx-auto">
            <Upload className="h-4 w-4" />
            Upload Document
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((doc, i) => {
            const Icon = typeIcons[doc.type]
            return (
              <div
                key={doc.id}
                className="card-interactive p-4 animate-fade-in-up opacity-0"
                style={{ animationDelay: `${0.04 * i}s` }}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={cn(
                      'w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0',
                      typeColors[doc.type]
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-foreground truncate" title={doc.name}>
                      {doc.name}
                    </div>
                    {doc.clientName && (
                      <div className="text-xs text-muted-foreground truncate">{doc.clientName}</div>
                    )}
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
                  <span>{doc.size}</span>
                  <span>{formatDate(doc.uploadedAt)}</span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
