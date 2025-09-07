"use client";
import { useState } from "react";

export default function PcosForm() {
  const [iVal, setIVal] = useState("");
  const [iiVal, setIiVal] = useState("");
  const [amhVal, setAmhVal] = useState("");
  const [result, setResult] = useState<string | null>(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("i_val", iVal);
    formData.append("ii_val", iiVal);
    formData.append("amh_val", amhVal);

    const res = await fetch("http://127.0.0.1:5000/single_predict", {
      method: "POST",
      body: formData,
    });

    const text = await res.text(); // Flask returns HTML
    setResult(text);
  };

  return (
    <div>
      <h2>PCOS Predictor</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="I beta-HCG"
          value={iVal}
          onChange={(e) => setIVal(e.target.value)}
        />
        <input
          type="number"
          placeholder="II beta-HCG"
          value={iiVal}
          onChange={(e) => setIiVal(e.target.value)}
        />
        <input
          type="number"
          placeholder="AMH"
          value={amhVal}
          onChange={(e) => setAmhVal(e.target.value)}
        />
        <button type="submit">Predict</button>
      </form>

      {result && (
        <div
          dangerouslySetInnerHTML={{ __html: result }}
        />
      )}
    </div>
  );
}
