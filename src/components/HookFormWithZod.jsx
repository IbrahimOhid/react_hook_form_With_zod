import React from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import z, { email } from "zod";

const HookFormWithZod = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
  } = useForm();
  // {
  //   defaultValues: {
  //     name: "John",
  //     email: "john@gmail.com",
  //     gender: "male",
  //   },
  // }
  const onsubmit = (formData) => {
    console.log(formData);
  };
  const option = [
    { value: "chocolate", label: "Chocolate" },
    { value: "strawberry", label: "Strawberry" },
    { value: "vanilla", label: "Vanilla" },
  ];

  const formSchema = z.object({
    name: z
      .string()
      .required("Enter a Name")
      .minLength(2, { message: "Name Must be more then 5 Character" })
      .pattern(/^[A-Za-z]+$/i, { message: "Name Must be Alphabetic" }),
      email:z.string().required('Enter a Email Address'),
      gender:z.

  });

  return (
    <div>
      <div className="bg-white border rounded-lg px-8 py-6 mx-auto my-8 max-w-2xl">
        <h2 className="text-2xl font-medium mb-4">
          User Survey - React Hook Form With Zod
        </h2>
        <form onSubmit={handleSubmit(onsubmit)}>
          <div className="mb-4">
            <label
              htmlFor="name"
              className="block text-gray-700 font-medium mb-2"
            >
              Name
            </label>
            <input
              {...register("name", {
                required: "Enter a Name",
                minLength: {
                  value: 5,
                  message: "Name Must be more then 5 Character",
                },
                pattern: {
                  value: /^[A-Za-z]+$/i,
                  message: "Name Must be Alphabetic",
                },
              })}
              type="text"
              id="name"
              name="name"
              className={`border border-gray-400 p-2 w-full rounded-lg focus:outline-none  ${errors.name ? "border-red-500" : "border-gray-300"}`}
            />
            {errors.name && (
              <p className="text-red-500">{errors.name.message}</p>
            )}
          </div>
          <div className="mb-4">
            <label
              htmlFor="email"
              className="block text-gray-700 font-medium mb-2"
            >
              Email
            </label>
            <input
              {...register("email", { required: "Enter a Email Address" })}
              type="text"
              id="email"
              name="email"
              className={`border border-gray-400 p-2 w-full rounded-lg focus:outline-none  ${errors.name ? "border-red-500" : "border-gray-300"}`}
            />
            {errors.email && (
              <p className="text-red-500">{errors.email.message}</p>
            )}
          </div>
          <div className="mb-4">
            <label
              htmlFor="gender"
              className="block text-gray-700 font-medium mb-2"
            >
              Gender
            </label>
            <select
              {...register("gender", { required: "Select a Gender" })}
              id="gender"
              name="gender"
              className={`border  p-2 w-full rounded-lg focus:outline-none  ${errors.gender ? "border-red-500" : "border-gray-300"}`}
            >
              <option value="">Select gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
            {errors.gender && (
              <p className="text-red-500">{errors.gender.message}</p>
            )}
          </div>
          <div className="mb-4">
            <label
              htmlFor="message"
              className="block text-gray-700 font-medium mb-2"
            >
              Message
            </label>
            <textarea
              {...register("message", { required: "Enter a Valuable Message" })}
              id="message"
              name="message"
              className={`border border-gray-400 p-2 w-full rounded-lg focus:outline-none  ${errors.message ? "border-red-500" : "border-gray-300"}`}
              rows={5}
              defaultValue={""}
            />
            {errors.message && (
              <p className="text-red-500">{errors.message.message}</p>
            )}
          </div>
          <div>
            <div className="mb-2">
              <Controller
                name="option"
                control={control}
                rules={{ required: "Select One Option" }}
                render={({ field }) => (
                  <Select {...field} isMulti options={option} />
                )}
              />
              {errors.option && (
                <p className="text-red-500">{errors.option.message}</p>
              )}
            </div>
            <button
              type="submit"
              className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 cursor-pointer"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default HookFormWithZod;
