import Brokerage from "./Brokerage";
import ChargesExplained from "./ChargesExplained";
import ChargesTable from "./ChargesTable";
import Hero from "./Hero";

export default function PricingPage() {
  return (
    <>
      <Hero />
      <Brokerage />
      <ChargesTable />
      <ChargesExplained />
    </>
  );
}
