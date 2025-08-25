import Link from "next/link";
import logoImg from "@/assets/logo.png";
import classes from "./main-header.module.css";
import Image from "next/image";
import ManiHeaderBackground from "./main-header-background";
import NavLink from "./nav-link";
// import { usePathname } from "next/navigation";
function MainHeader() {
  // const path = usePathname();
  return (
    <>
      <ManiHeaderBackground />
      <header className={classes.header}>
        <Link href={"/"} className={classes.logo}>
          <Image src={logoImg} alt="food logo" priority />
          Mextlevel food
        </Link>

        <nav className={classes.nav}>
          <ul>
            <li>
              <NavLink href={"/meals"}>Browse Meals</NavLink>
            </li>
            <li>
              <NavLink href={"/community"}>Join the cummunity</NavLink>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}

export default MainHeader;
