import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders Ads Manager brand", () => {
  render(<App />);
  expect(screen.getByText("Ads Manager")).toBeInTheDocument();
});
