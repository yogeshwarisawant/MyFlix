require("dotenv").config();
const mongoose = require("mongoose");
const Movie = require("../models/Movie");

async function main() {
  try {
    await mongoose.connect(process.env.MONGO_URL);

    const result = await Movie.updateOne(
      { title: "The Dark Knight" },
      {
        $set: {
          trailer: "https://www.youtube.com/embed/kmJLuwP3MbY"
        }
      }
    );

    console.log("Dark Knight trailer updated:", result.modifiedCount);
  } catch (error) {
    console.error(error);
  } finally {
    await mongoose.disconnect();
  }
}

main();
