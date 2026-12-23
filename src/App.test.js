import { render, screen } from "@testing-library/react";
import App from "./App";

test("shows the current role and keeps the Amazon internship in history", () => {
  render(<App />);
  expect(screen.getByText(/Software Engineer at Amazon/)).toBeInTheDocument();
  expect(screen.getByText(/SDE Intern/)).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Experience" })).toBeInTheDocument();
});
