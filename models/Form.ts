import mongoose, { Schema } from "mongoose";

const FormSchema = new Schema(
  {
    name: String,
    description: String,

    fields: [
      {
        type: {
          type: String,
          enum: [
            "text",
            "number",
            "email",
            "date",
            "select",
            "checkbox",
            "radio",
            "textarea",
            "file",
          ],
          required: true,
        },
        label: {
          type: String,
          required: true,
        },
        placeholder: {
          type: String,
          default: "",
        },

        required: {
          type: Boolean,
          default: false,
        },
        options: {
          type: [String],
          default: [],
        },
        validation: {
  minLength: {
    type: Number,
    default: 0,
  },

  maxLength: {
    type: Number,
    default: 0,
  },
},
      },
    ],
    

userId: { type: String, ref: "User" },
  },
  { timestamps: true },
);

export default mongoose.models.Form || mongoose.model("Form", FormSchema);
