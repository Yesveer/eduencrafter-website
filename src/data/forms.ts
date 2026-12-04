export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "number" | "select" | "textarea";
  required?: boolean;
  options?: string[];
  placeholder?: string;
  full?: boolean;
};

export const baseFields = (orgLabel = "College / University Name"): Field[] => [
  { name: "name", label: "Full Name", required: true },
  { name: "email", label: "Official Email", type: "email", required: true },
  { name: "phone", label: "Phone Number (10 digits)", type: "tel", required: true, placeholder: "98XXXXXXXX" },
  { name: "org", label: orgLabel, required: true },
  { name: "role", label: "Your Designation / Role" },
];
