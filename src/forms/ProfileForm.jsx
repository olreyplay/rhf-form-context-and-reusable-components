import React from "react";
import { useForm, FormProvider } from "react-hook-form";
import TextInput from "../components/TextInput";

export default function ProfileForm() {
  const methods = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
    },
  });

  const onSubmit = (data) => {
    console.log("Profile data:", data);
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)}>
        <h2>Edit Profile</h2>

        <TextInput name="firstName" label="First Name" />

        <TextInput name="lastName" label="Last Name" />

        <TextInput name="email" label="Email" type="email" />

        <button type="submit">Save changes</button>
      </form>
    </FormProvider>
  );
}
