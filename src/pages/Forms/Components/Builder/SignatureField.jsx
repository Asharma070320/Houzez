// components/SignatureField.jsx
import React, { useState } from "react";

export default function SignatureField({ value, onChange }) {
  return (
    <div className="p-2">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Sign here"
        className="border p-2 rounded w-full italic text-2xl font-signature"
      />
      <div className="mt-2 italic text-3xl font-signature">{value}</div>
    </div>
  );
}
