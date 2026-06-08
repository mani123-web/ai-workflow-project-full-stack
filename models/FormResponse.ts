import mongoose, {
  Schema,
} from "mongoose";

const FormResponseSchema =
  new Schema(
    {
      formId: {
      type: String,
        ref: "Form",
        required: true,
      },

      responses: {
        type:
          Schema.Types.Mixed,
        default: {},
      },
    },
    {
      timestamps: true,
    }
  );

export default mongoose.models
  .FormResponse ||
  mongoose.model(
    "FormResponse",
    FormResponseSchema
  );