import { useState } from "react";
import { XMLBuilder } from "fast-xml-parser";

const JsonToXML = () => {
  const [jsonInput, setJsonInput] = useState("");
  const [xmlOutput, setXmlOutput] = useState("");

  const builder = new XMLBuilder({
    format: true,
    ignoreAttributes: false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      const jsonData = JSON.parse(jsonInput);
      const result = builder.build(jsonData);
      setXmlOutput(result);
    } catch (error) {
      setXmlOutput("Invalid JSON!");
      console.error(error);
    }
  };

  return (
    <div>
      <h1>JSON to XML</h1>
      <form onSubmit={handleSubmit}>
        <textarea
          placeholder="Enter your JSON..."
          value={jsonInput}
          onChange={(e) => setJsonInput(e.target.value)}
        ></textarea>
        <input type="submit" value="Convert" />
      </form>
      <pre>{xmlOutput}</pre>
    </div>
  );
};

export default JsonToXML;
