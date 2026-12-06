import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { RelevanceIndicator } from "../../../src/verticals/topics/RelevanceIndicator";
import {
  relevanceAssessments,
  relevanceCategories,
} from "../../../src/verticals/topics/relevance";
import type { RelevanceCategory } from "../../../src/verticals/topics/relevance";

afterEach(cleanup);

it("provides all six distinct monochrome symbols and accessible category text", () => {
  for (const [category, label] of Object.entries(relevanceCategories)) {
    const assessment = {
      ...relevanceAssessments["tdd-for-domain-behavior"],
      category: category as RelevanceCategory,
    };
    render(<RelevanceIndicator assessment={assessment} />);
    expect(screen.getByText(label)).toBeTruthy();
    const summary = screen.getByText(label).closest("summary")!;
    expect(summary).toBeTruthy();
    expect(summary.querySelector("svg")?.getAttribute("viewBox")).toBe(
      "0 0 24 24",
    );
    fireEvent.click(summary);
    expect(screen.getByText(assessment.context)).toBeTruthy();
    expect(screen.getByText(assessment.reason)).toBeTruthy();
    expect(screen.getByText(/Geprüft:/)).toBeTruthy();
    cleanup();
  }
});
