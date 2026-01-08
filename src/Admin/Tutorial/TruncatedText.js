import { useState } from "react";

const TruncatedText = ({ text, limit = 100 }) => {
  const [expanded, setExpanded] = useState(false);

  if (!text) return null;

  const isLong = text.length > limit;
  const displayText = expanded || !isLong ? text : text.slice(0, limit) + "...";

  return (
    <div>
      {displayText}{" "}
      {isLong && (
        <span
          onClick={() => setExpanded((prev) => !prev)}
          style={{ color: "blue", cursor: "pointer", fontWeight: "500" }}
        >
          {expanded ? "Show less" : "Read more"}
        </span>
      )}
    </div>
  );
};

export default TruncatedText;
