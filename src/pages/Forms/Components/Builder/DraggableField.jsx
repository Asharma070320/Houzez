export default function DraggableField({ id, label, icon: Icon, data }) {
  return (
    <div
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData(
          "application/json",
          JSON.stringify({
            ...data,
            fromPalette: true,
            options: ["checkbox", "radio", "select"].includes(data.type)
              ? ["Option 1", "Option 2"]
              : undefined,
          })
        );
      }}
      className="flex items-center gap-3 p-3 bg-gray-50 hover:bg-blue-50 border border-gray-200 hover:border-blue-200 rounded-lg cursor-grab active:cursor-grabbing transition-all duration-200 group"
    >
      {Icon && (
        <Icon size={18} className="text-gray-500 group-hover:text-blue-500" />
      )}
      <span className="text-sm font-medium text-gray-700 group-hover:text-blue-700">
        {label}
      </span>
    </div>
  );
}
