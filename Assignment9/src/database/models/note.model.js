import mongoose from "mongoose";

const noteSchema = mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      validate: {
        validator: function (v) {
          return v !== v.toUpperCase();
        },
        message: (props) =>
          `${props.value} is not a valid title (shouldn't be entirely uppercase)!`,
      },
    },
    content: {
      type: String,
      required: true,
    },
    userId: {
      type: mongoose.ObjectId,
      required: true,
      ref: "users",
    },
  },
  {
    timestamps: true,
  },
);

export const noteModel = mongoose.model("notes", noteSchema);
