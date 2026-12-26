import { useState } from "react";
import { XMLParser } from "fast-xml-parser";
const XMLToJson = () => {
  const [xmlInput, setXmlInput] = useState("");
  const [jsonOutput, setJsonOutput] = useState("");

  const handleConvert = (e) => {
    e.preventDefault();
    try {
      const parser = new XMLParser();
      const result = parser.parse(xmlInput);
      setJsonOutput(JSON.stringify(result, null, 2));
    } catch (error) {
      setJsonOutput("Invalid XML!");
      console.log(error);
    }
  };
  
  return (
    <div>
      <h1>XML to JSON</h1>
      <form onSubmit={handleConvert}>
        <textarea
          placeholder="Type your XML here..."
          value={xmlInput}
          onChange={(e) => setXmlInput(e.target.value)}
        ></textarea>
        <input type="submit" value="Convert" />
      </form>
      <pre>{jsonOutput}</pre>
    </div>
  );
};

export default XMLToJson;
