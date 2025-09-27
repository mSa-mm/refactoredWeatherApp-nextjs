import mongoose, {model} from "mongoose";
import { WeatherInterface } from "./interface";
import { WeatherSchema } from "./schema";

export default mongoose.models.Weather ||
   mongoose.model<WeatherInterface>("Weather", WeatherSchema);

