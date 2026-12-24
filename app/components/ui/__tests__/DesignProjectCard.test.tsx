import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import DesignProjectCard from "@/app/components/ui/DesignProjectCard";
import { designProjects } from "@/lib/data";

vi.mock("@/app/hooks/useLazyVideo", () => ({
  useLazyVideo: () => ({ videoRef: { current: null }, shouldLoad: false }),
}));

// jsdom has none, and framer-motion's whileInView needs one.
vi.stubGlobal(
  "IntersectionObserver",
  class {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
);

describe("the 3D modeling project", () => {
  it("comes first, so it leads the home carousel and the design page", () => {
    expect(designProjects[0].title).toBe("3D modeling");
  });

  it("shows its wide image at full height, so the card can pan across it", () => {
    render(<DesignProjectCard project={designProjects[0]} index={0} onClick={() => {}} showTitle />);
    expect(screen.getByRole("heading", { name: "3D modeling" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "3D modeling" })).toHaveClass("h-full", "w-auto");
  });
});
