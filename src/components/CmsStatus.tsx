import type { CmsState } from '@/hooks/useCms'

interface CmsStatusProps {
  state: CmsState<unknown> & { retry: () => void }
  label: string
  empty?: string
  className?: string
}

export default function CmsStatus({ state, label, empty, className = '' }: CmsStatusProps) {
  if (state.status === 'ready' && !empty) return null

  return (
    <div className={'text-sm text-brand-muted ' + className}>
      <p role="status">
        {state.status === 'loading' && 'Loading ' + label + '…'}
        {state.status === 'ready' && empty}
        {state.status === 'error' && (
          state.data === undefined
            ? 'Could not load ' + label + '.'
            : 'Could not refresh ' + label + '. Showing the last verified content.'
        )}
      </p>
      {state.status === 'error' && state.data !== undefined && empty && <p>{empty}</p>}
      {state.status === 'error' && (
        <button type="button" onClick={state.retry} className="mt-2 rounded-sm font-semibold text-brand-accent underline focus-visible:outline-2">
          Retry {label}
        </button>
      )}
    </div>
  )
}
