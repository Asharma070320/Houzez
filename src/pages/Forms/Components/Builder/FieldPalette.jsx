import DraggableField from "./DraggableField";
import { formFieldTypes } from "../utils/formFieldTypes";

export default function FieldPalette() {
  return (
    <div className="space-y-6 overflow h-[65vh]">
      {[
        ...new Set(formFieldTypes.map((f) => f.category || "General Fields")),
      ].map((category) => (
        <div key={category}>
          <h3 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wider">
            {category}
          </h3>
          <div className="grid grid-cols-1 gap-2">
            {formFieldTypes
              .filter(
                (fields) => (fields.category || "General Fields") === category
              )
              .map((fields) => (
                <div
                  key={fields.id}
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData(
                      "application/json",
                      JSON.stringify({
                        ...fields,
                        fromPalette: true,
                        options: ["checkbox", "radio", "select"].includes(
                          fields.type
                        )
                          ? ["Option 1", "Option 2"]
                          : undefined,
                      })
                    );
                  }}
                  className="flex items-center gap-3 p-3 bg-gray-50 hover:bg-red-50 border border-gray-200 hover:border-red-200 rounded-lg cursor-grab active:cursor-grabbing transition-all duration-200 group"
                >
                  <span className="text-gray-500 group-hover:text-red-500">
                    {fields.icon}
                  </span>
                  <span className="text-sm font-medium text-gray-700 group-hover:text-red-700">
                    {fields.label}
                  </span>
                </div>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}
