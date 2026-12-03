// Bring in our interactive Design System showcase component.
import DesignSystemShowcase from "@/components/DesignSystemShowcase";

// Render the PrismUI showcase at http://localhost:3000.
export default function HomePage() {
  // Wrap the UI kit showcase inside a semantic <main> landmark.
  return (
    <main>
      <DesignSystemShowcase />
    </main>
  );
}
