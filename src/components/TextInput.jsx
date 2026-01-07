import React from "react";
import { useFormContext } from "react-hook-form";

export default function TextInput({ name, label, type = "text" }) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <div>
      <label>{label}</label>
      <input type={type} {...register(name)} />
      {errors[name] && <p>{errors[name].message}</p>}
    </div>
  );
}
