import nextConfig from "eslint-config-next";
import tailwindcss from "eslint-plugin-tailwindcss";

export default [
  ...nextConfig,
  tailwindcss.configs.recommended,
  {
    rules: {
      "@next/next/no-img-element": "off",
      "jsx-a11y/alt-text": "off",
      "react-hooks/exhaustive-deps": "off",
      "tailwindcss/enforces-negative-arbitrary-values": "off",
      "tailwindcss/no-contradicting-classname": "off",
      "tailwindcss/no-custom-classname": "off",
      "tailwindcss/no-unnecessary-arbitrary-value": "off",
      "react/no-unescaped-entities": "off",
    },
    settings: {
      tailwindcss: {
        callees: ["cn", "cva"],
      },
    },
  },
];
