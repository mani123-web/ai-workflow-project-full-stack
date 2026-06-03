import mongoose, { Schema } from "mongoose";

const FormSchema = new Schema(
  {
    name: String,
    description: String,

    fields: [
      {
         type: {
      type: String,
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
      },
    ],

    userId: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export default mongoose.models.Form ||
  mongoose.model("Form", FormSchema);