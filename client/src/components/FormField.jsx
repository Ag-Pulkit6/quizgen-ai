// A label + input + error message, reused in every form.
export default function FormField({ label, id, error, ...inputProps }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-200">
        {label}
      </label>
      <input
        id={id}
        name={id}
        className={error ? 'input input-error' : 'input'}
        aria-invalid={Boolean(error)}
        {...inputProps}
      />
      {error && <p className="mt-1.5 text-sm text-coral">{error}</p>}
    </div>
  )
}