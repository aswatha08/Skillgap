import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";

// Zod validation schema
const careerSchema = z.object({
  name: z
    .string()
    .min(3, "Name must contain at least 3 characters"),

  email: z
    .string()
    .min(1, "Email is required")
    .email("Enter a valid email address"),

  targetRole: z
    .string()
    .min(1, "Please select your target career role"),

  experience: z
    .string()
    .min(1, "Please select your experience level"),

  skills: z
    .string()
    .min(2, "Please enter your current skills"),

  learningHours: z
    .string()
    .min(1, "Please select your weekly learning hours"),

  goal: z
    .string()
    .min(10, "Career goal must contain at least 10 characters")
    .max(300, "Career goal cannot exceed 300 characters"),
});

function CareerProfile() {
  const [success, setSuccess] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(careerSchema),
  });

  // Form submission
  const onSubmit = async (data) => {
    setSuccess("");

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    console.log("Career Profile:", data);

    setSuccess("Career profile submitted successfully!");

    reset();
  };

  const inputStyle =
    "w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500";

  const errorStyle = "text-red-500 text-sm mt-1";

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-md">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">
        Career Profile
      </h1>

      <p className="text-gray-500 mb-6">
        Enter your details to receive personalized career recommendations.
      </p>

      {success && (
        <div className="bg-green-100 text-green-700 p-4 rounded-lg mb-5">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

        {/* Name */}
        <div>
          <label className="block font-medium mb-2">
            Full Name
          </label>

          <input
            type="text"
            placeholder="Enter your full name"
            {...register("name")}
            className={inputStyle}
          />

          {errors.name && (
            <p className={errorStyle}>{errors.name.message}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block font-medium mb-2">
            Email Address
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            {...register("email")}
            className={inputStyle}
          />

          {errors.email && (
            <p className={errorStyle}>{errors.email.message}</p>
          )}
        </div>

        {/* Target Role */}
        <div>
          <label className="block font-medium mb-2">
            Target Career Role
          </label>

          <select {...register("targetRole")} className={inputStyle}>
            <option value="">Select a career role</option>
            <option value="Full Stack Developer">Full Stack Developer</option>
            <option value="Frontend Developer">Frontend Developer</option>
            <option value="Backend Developer">Backend Developer</option>
            <option value="Data Analyst">Data Analyst</option>
            <option value="AI/ML Engineer">AI/ML Engineer</option>
            <option value="Java Developer">Java Developer</option>
          </select>

          {errors.targetRole && (
            <p className={errorStyle}>{errors.targetRole.message}</p>
          )}
        </div>

        {/* Experience */}
        <div>
          <label className="block font-medium mb-2">
            Experience Level
          </label>

          <select {...register("experience")} className={inputStyle}>
            <option value="">Select experience</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>

          {errors.experience && (
            <p className={errorStyle}>{errors.experience.message}</p>
          )}
        </div>

        {/* Skills */}
        <div>
          <label className="block font-medium mb-2">
            Current Skills
          </label>

          <input
            type="text"
            placeholder="Example: HTML, CSS, Java, Python"
            {...register("skills")}
            className={inputStyle}
          />

          {errors.skills && (
            <p className={errorStyle}>{errors.skills.message}</p>
          )}
        </div>

        {/* Learning Hours */}
        <div>
          <label className="block font-medium mb-2">
            Weekly Learning Hours
          </label>

          <select {...register("learningHours")} className={inputStyle}>
            <option value="">Select learning hours</option>
            <option value="1-5 hours">1-5 hours</option>
            <option value="5-10 hours">5-10 hours</option>
            <option value="10-15 hours">10-15 hours</option>
            <option value="15+ hours">15+ hours</option>
          </select>

          {errors.learningHours && (
            <p className={errorStyle}>
              {errors.learningHours.message}
            </p>
          )}
        </div>

        {/* Career Goal */}
        <div>
          <label className="block font-medium mb-2">
            Career Goal
          </label>

          <textarea
            rows="4"
            placeholder="Describe your career goal..."
            {...register("goal")}
            className={inputStyle}
          />

          {errors.goal && (
            <p className={errorStyle}>{errors.goal.message}</p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50"
        >
          {isSubmitting ? "Submitting..." : "Submit Career Profile"}
        </button>

      </form>
    </div>
  );
}

export default CareerProfile;