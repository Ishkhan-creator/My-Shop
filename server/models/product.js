import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            required: true
        },
        price: {
            type: Number,
            required: true
        },
        category: {
            type: String,
            enum: ["clothes", "shoes", "watches", "headphones"],
            required: true
        },
        brand: {
            type: String
        },
        sizes: [
            Number
        ],
        colors: [
            String
        ],
        image: {type:String, required:true}
    },
);

export default mongoose.model("Product", productSchema);