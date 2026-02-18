import { colors } from "../assets/colors"

export type FieldType = "text" | "textarea" | "select" | "date"

export interface FieldConfig {
  name: string
  label: string
  type: FieldType
  required?: boolean
  options?: { value: string; label: string }[]
  placeholder?: string
}

interface FormBuilderProps {
  fields: FieldConfig[]
  formData: Record<string, string | boolean | undefined>
  initialData?: Record<string, string | boolean | undefined> // untuk edit comparison
  onFormChange: (field: string, value: string | boolean) => void
  isEdit?: boolean
  onSubmit: () => void
  onCancel: () => void
  submitLabel?: string
}

export function FormBuilder({
  fields,
  formData,
  initialData,
  onFormChange,
  isEdit = false,
  onSubmit,
  onCancel,
  submitLabel
}: FormBuilderProps) {
  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "8px",
    border: `1px solid ${colors.neutral.border}`,
    borderRadius: "4px",
    fontSize: "14px",
    boxSizing: "border-box"
  }

  const labelStyle: React.CSSProperties = {
    display: "block",
    marginBottom: "5px",
    fontWeight: "bold",
    color: colors.neutral.dark
  }

  const finalSubmitLabel = submitLabel ?? (isEdit ? "Update" : "Save")

  const isChanged =
    isEdit && initialData
      ? JSON.stringify(formData) !== JSON.stringify(initialData)
      : true

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "15px", padding: "20px" }}>
      {fields.map((field) => (
        <div key={field.name}>
          <label style={labelStyle}>
            {field.label}
            {field.required && <span style={{ color: "#ef4444" }}> *</span>}
          </label>

          {field.type === "text" && (
            <input
              type="text"
              value={`${formData[field.name] || ""}`}
              onChange={(e) => onFormChange(field.name, e.target.value)}
              placeholder={field.placeholder}
              style={inputStyle}
            />
          )}

          {field.type === "textarea" && (
            <textarea
              value={`${formData[field.name] || ""}`}
              onChange={(e) => onFormChange(field.name, e.target.value)}
              placeholder={field.placeholder}
              style={{
                ...inputStyle,
                minHeight: "80px",
                resize: "vertical"
              }}
            />
          )}

          {field.type === "select" && (
            <select
              value={`${formData[field.name] || ""}`}
              onChange={(e) => onFormChange(field.name, e.target.value)}
              style={inputStyle}
            >
              <option value="">-- Select {field.label} --</option>
              {field.options?.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          )}

          {field.type === "date" && (
            <input
              type="date"
              value={`${formData[field.name] || ""}`}
              onChange={(e) => onFormChange(field.name, e.target.value)}
              style={inputStyle}
            />
          )}
        </div>
      ))}

      <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end", marginTop: "10px" }}>
        <button
          type="button"
          onClick={onCancel}
          style={{
            padding: "8px 16px",
            backgroundColor: colors.neutral.border,
            color: colors.neutral.dark,
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontSize: "14px"
          }}
        >
          Cancel
        </button>

        <button
          type="button"
          onClick={onSubmit}
          disabled={!isChanged}
          style={{
            padding: "8px 16px",
            backgroundColor: "#059669",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: !isChanged ? "not-allowed" : "pointer",
            fontSize: "14px",
            fontWeight: "bold",
            opacity: !isChanged ? 0.6 : 1
          }}
        >
          {finalSubmitLabel}
        </button>
      </div>
    </div>
  )
}
