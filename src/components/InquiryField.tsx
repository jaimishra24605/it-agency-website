import type { ReactNode } from 'react'

interface FieldProps {
  name: string
  label: string
  required?: boolean
  type?: 'text' | 'email' | 'tel' | 'date' | 'time' | 'textarea' | 'select'
  autoComplete?: string
  maxLength?: number
  initial?: string
  error?: string
  children?: ReactNode
}

export default function InquiryField({
  name, label, required, type = 'text', autoComplete, maxLength, initial, error, children,
}: FieldProps) {
  const inputProps = {
    name, id: name, required, autoComplete, defaultValue: initial,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? name + '-error' : undefined,
  }
  return (
    <div className="inquiry-field">
      <label htmlFor={name}>{label}{!required && <small> (optional)</small>}</label>
      {type === 'textarea' ? <textarea {...inputProps} rows={4} maxLength={5000} />
        : type === 'select' ? <select {...inputProps}>{children}</select>
        : <input {...inputProps} type={type} maxLength={maxLength} />}
      {error && <small className="field-error" id={name + '-error'}>{error}</small>}
    </div>
  )
}
