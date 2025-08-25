import fs from "node:fs";
import sql from "better-sqlite3";
import slugify from "slugify";
import xss from "xss";

const db = sql("meals.db");

export async function getMeals() {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  //   throw new Error("something went wrong?");
  return db.prepare("SELECT * FROM meals").all();
}

export function getMeal(slug) {
  return db.prepare("SELECT * FROM meals where slug = ?").get(slug);
}

export async function saveMeal(meal) {
  meal.slug = slugify(meal.title, { lower: true });
  meal.instructions = xss(meal.instructions);

  const imgExtension = meal.image.name.split(".").pop();
  const imgName = `${meal.slug}.${imgExtension}`;

  const stream = fs.createWriteStream(`public/images/${imgName}`);
  const imgaBuffer = await meal.image.arrayBuffer();
  stream.write(Buffer.from(imgaBuffer), (error) => {
    if (error) {
      throw new Error("field to save image");
    }
  });
  meal.image = `/images/${imgName}`;

  db.prepare(
    `
    INSERT INTO meals (title, summary, instructions, creator, creator_email, image, slug)
     VALUES
     (
      @title,
      @summary,
      @instructions,
      @creator,
      @creator_email,
      @image,
      @slug
     )
  `,
  ).run(meal);
}
