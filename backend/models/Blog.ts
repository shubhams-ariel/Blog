import mongoose, { Schema, Document } from "mongoose";

export interface IBlog extends Document {
  title: string;
  content: string;
  tags?: string[];
  image?: string;   
  author: {
    id: string;
    username: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

const BlogSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
    tags: [{ type: String }],
    image: { type: String }, 
    author: {
      id: { type: Schema.Types.ObjectId, ref: "User", required: true },
      username: { type: String, required: true },
      
    },
  },
  { timestamps: true }
);

export default mongoose.model<IBlog>("Blog", BlogSchema);
