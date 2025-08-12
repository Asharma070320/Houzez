import { useDroppable } from "@dnd-kit/core";

export default function FormCanvas({ children }) {
  const { isOver, setNodeRef } = useDroppable({
    id: "canvas",
  });
  return (
    <>
      <h2 className="font-bold mb-2 text-2xl">Form Canvas</h2>
      <div
        ref={setNodeRef}
        className={`border-2 rounded-lg border-dashed flex justify-center border-red-500  sm:p-6 min-h-[300px] sm:min-h-[400px]${
          isOver ? "bg-white" : "bg-gray-100 border-gray-300"
        }`}
      >
        {children}
      </div>
    </>
  );
}
