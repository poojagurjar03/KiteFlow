import { model } from "mongoose";
import { UserSchema } from "../schemas/UserSchema.js";

const UserModel = model("user", UserSchema);

export { UserModel };
