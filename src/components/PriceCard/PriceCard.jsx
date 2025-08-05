import React from "react";

const PriceCard = ({
  title,
  price,
  period,
  description,
  features,
  highlight = false,
}) => {
  return (
    <div
      className={`rounded-lg p-6 w-80 shadow-sm border ${
        highlight
          ? "bg-[#082b73] text-white border-none"
          : "bg-white text-black"
      }`}
    >
      {/* Star + Title */}
      <h2 className="text-xs tracking-widest font-medium mb-2 flex items-center gap-2">
        {highlight && <span>⭐</span>}
        {title}
      </h2>
      <hr className={`mb-4 ${highlight ? "border-gray-400" : ""}`} />

      {/* Price */}
      <div className="flex items-center mb-4">
        <span className="text-4xl font-bold">{price}</span>
        <span
          className={`ml-2 px-2 py-1 rounded text-sm font-medium ${
            highlight
              ? "bg-[#1c3f8d] text-white"
              : "bg-[#E8F4FB] text-[#007BBD]"
          }`}
        >
          {period}
        </span>
      </div>

      {/* Description */}
      <p className="text-sm mb-4 leading-snug">{description}</p>

      {/* Features */}
      <ul className="space-y-2 text-sm mb-6">
        {features.map((feature, i) => (
          <li key={i} className="flex items-center gap-2">
            <span className={highlight ? "text-white" : "text-[#007BBD]"}>
              ✔
            </span>
            {feature}
          </li>
        ))}
      </ul>

      {/* Button */}
      <button
        className={`w-full py-2 rounded-md text-sm font-medium ${
          highlight
            ? "bg-white text-black hover:bg-gray-200"
            : "bg-[#007BBD] text-white hover:bg-[#006ba6]"
        }`}
      >
        Buy Now
      </button>
    </div>
  );
};

export default PriceCard;
