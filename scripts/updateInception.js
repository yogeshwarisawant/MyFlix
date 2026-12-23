require("dotenv").config();
const mongoose = require("mongoose");
const Movie = require("../models/Movie");

async function main() {
  try {
    await mongoose.connect(process.env.MONGO_URL);

    const result = await Movie.updateOne(
      { title: "Inception" },
      {
        $set: {
          trailer: "https://www.youtube.com/embed/YoHD9XEInc0"
        }
      }
    );

    console.log("Inception trailer updated:", result.modifiedCount);
  } catch (error) {
    console.error(error);
  } finally {
    await mongoose.disconnect();
  }
}

main();
