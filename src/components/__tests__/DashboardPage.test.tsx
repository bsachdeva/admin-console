import { render, screen } from "@testing-library/react";
import { DashboardPage } from "@/components/DashboardPage";

test("renders dashboard heading", () => {
  render(<DashboardPage />);
  expect(screen.getByText(/Admin Dashboard/i)).toBeInTheDocument();
});
