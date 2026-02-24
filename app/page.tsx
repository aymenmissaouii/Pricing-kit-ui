import PricingSection from "@/components/pricing_section";
import LifetimeDealPricing from "@/components/lifetime_deal_pricing";
import PricingComparisonTable from "@/components/pricing_comparison_table";
import PayAsYouGoPricing from "@/components/payasyougo_pricing";
import SplitLayoutPricing from "@/components/split_layout_pricing";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <PricingSection />
      <SplitLayoutPricing />
      <PricingComparisonTable />
      <PayAsYouGoPricing />
      <LifetimeDealPricing />
    </main>
  );
}
