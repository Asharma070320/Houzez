// SignaturePad.jsx
import { useRef, useState } from "react";
import SignatureCanvas from "react-signature-canvas";

const SignaturePad = ({ onChange }) => {
  const sigCanvas = useRef(null);
  const [data, setData] = useState("");

  const clear = () => {
    sigCanvas.current.clear();
    setData("");
    onChange("");
  };

  const save = () => {
    if (!sigCanvas.current.isEmpty()) {
      const signature = sigCanvas.current
        .getTrimmedCanvas()
        .toDataURL("image/png");
      onChange(signature);
    } else {
      onChange("");
    }
  };

  return (
    <div className="flex flex-col justify-center items-center w-full">
      <SignatureCanvas
        ref={sigCanvas}
        penColor="black"
        canvasProps={{
          width: 700,
          height: 250,
          style: { width: "100%", height: "250px" },
          className: "bg-gray-50 border border-gray-300 rounded-md w-full",
        }}
        onEnd={save} // Auto-save when user finishes drawing
      />
      <div className="flex gap-2 mt-2">
        <button
          type="button"
          onClick={clear}
          className="px-3 py-1 bg-gray-200 rounded"
        >
          Clear
        </button>
      </div>

      {data && (
        <div className="mt-2">
          <img
            src={data}
            alt="signature preview"
            className="border w-32 h-auto"
          />
        </div>
      )}
    </div>
  );
};

export default SignaturePad;
