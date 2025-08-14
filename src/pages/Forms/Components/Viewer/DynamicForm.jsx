import { useFormik } from "formik";
import * as Yup from "yup";

export default function DynamicForm({ fields, onSubmit }) {
  const formik = useFormik({
    initialValues: fields.reduce((acc, field) => {
      acc[field.uniqueId] = "";
      return acc;
    }, {}),
    validationSchema: Yup.object(
      fields.reduce((schema, field) => {
        if (field.type === "text") {
          schema[field.uniqueId] = Yup.string().required("Required");
        }
        return schema;
      }, {})
    ),
    onSubmit,
  });

  return (
    <form onSubmit={formik.handleSubmit} className="space-y-4">
      {fields.map((field) => (
        <div key={field.uniqueId}>
          {field.type === "text" && (
            <input
              type="text"
              placeholder={field.placeholder}
              name={field.uniqueId}
              onChange={formik.handleChange}
              value={formik.values[field.uniqueId]}
              className="border w-full p-2 rounded"
            />
          )}
          {field.type === "textarea" && (
            <textarea
              placeholder={field.placeholder}
              name={field.uniqueId}
              onChange={formik.handleChange}
              value={formik.values[field.uniqueId]}
              className="border w-full p-2 rounded"
            />
          )}
          {field.type === "checkbox" && (
            <label>
              <input
                type="checkbox"
                name={field.uniqueId}
                onChange={formik.handleChange}
              />{" "}
              {field.label}
            </label>
          )}
          {field.type === "select" && (
            <select
              name={field.uniqueId}
              onChange={formik.handleChange}
              value={formik.values[field.uniqueId]}
              className="border w-full p-2 rounded"
            >
              {field.options.map((opt, i) => (
                <option key={i}>{opt}</option>
              ))}
            </select>
          )}
          {formik.errors[field.uniqueId] && (
            <p className="text-red-500 text-sm">
              {formik.errors[field.uniqueId]}
            </p>
          )}
        </div>
      ))}
      <button
        type="submit"
        className="bg-green-500 text-white px-4 py-2 rounded"
      >
        Submit
      </button>
    </form>
  );
}
