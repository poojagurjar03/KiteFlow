import Account from "./Account";
import Investments from "./Investments";
import Hero from "./hero";
import OpenAccount from "../OpenAccount";

export default function Signup() {
  return (
    <>
      <Hero />
      <Investments />
      <Account />
      <OpenAccount />
    </>
  );
}
