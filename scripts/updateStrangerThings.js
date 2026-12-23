require("dotenv").config();
const mongoose = require("mongoose");
const Movie = require("../models/Movie");

async function main() {
  try {
    await mongoose.connect(process.env.MONGO_URL);

    const result = await Movie.updateOne(
      { title: "Stranger Things" },
      {
        $set: {
          imageSmall: "/images/stranger-things.jpg",
          trailer: "https://www.youtube.com/embed/ncn84cMWgRA"
        }
      }
    );

    console.log("Stranger Things updated:", result.modifiedCount);
    console.log("Official Netflix trailer added!");
  } catch (error) {
    console.error(error);
  } finally {
    await mongoose.disconnect();
  }
}

main();
