import React from "react";

// ✅ Utility function
const truncateText = (text: string, limit: number): string => {
  if (!text) return "";
  return text.length > limit ? text.substring(0, limit) + "..." : text;
};

// ✅ Component with tooltip
interface TruncateProps {
  text: string;
  limit: number;
  className?: string;
}

const TruncateWithTooltip: React.FC<TruncateProps> = ({ text, limit, className }) => {
  const truncated = truncateText(text, limit);

  return (
    <div
      className={`w-100  py-1 ${className}`}
      title={text} // 👈 Tooltip on hover
    >
      {truncated}
    </div>
  );
};

export default TruncateWithTooltip;
