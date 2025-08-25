import Link from "next/link";
import classes from "./page.module.css";
import MealsGrid from "@/components/meals/meals-grid";
import { getMeals } from "@/lib/meals";
import { Suspense } from "react";

async function Meal() {
  const meals = await getMeals();

  return <MealsGrid meals={meals} />;
}
function MealsPage() {
  return (
    <>
      <header className={classes.header}>
        <h1>
          Delicious food, created{" "}
          <span className={classes.highlight}>by You</span>
        </h1>
        <p>
          Chose your favorite recipi and cook it yourself. it is easy and fun
        </p>
        <p className={classes.cta}>
          <Link href={"/meals/share"}>Share your favorite recipi</Link>
        </p>
      </header>
      <main>
        <Suspense
          fallback={<p className={classes.loading}>Featching data...</p>}
        >
          <Meal />
        </Suspense>
      </main>
    </>
  );
}

export default MealsPage;
