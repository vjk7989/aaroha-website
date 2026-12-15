import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Stats } from "@/components/site/stats";

const expected = [
  ["6", "En-suite rooms"],
  ["G+1", "Roof deck & observatory"],
  ["40 min", "From BLR airport"],
  ["6", "Ways to switch off"],
] as const;

describe("Stats", () => {
  it("renders 4 stats with value and label, in order", () => {
    render(<Stats />);
    const labels = expected.map(([, label]) => screen.getByText(label));
    expect(labels).toHaveLength(4);
    labels.forEach((labelEl, i) => {
      const value = labelEl.previousElementSibling as HTMLElement;
      expect(value).toHaveTextContent(new RegExp(`^${expected[i][0].replace("+", "\\+")}$`));
    });
    for (let i = 1; i < labels.length; i++) {
      expect(labels[i - 1].compareDocumentPosition(labels[i]) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    }
  });

  it("renders the value 6 twice (duplicate values are not collapsed)", () => {
    render(<Stats />);
    expect(screen.getAllByText("6", { exact: true })).toHaveLength(2);
  });

  it("renders no h1", () => {
    render(<Stats />);
    expect(screen.queryByRole("heading", { level: 1 })).toBeNull();
  });
});
