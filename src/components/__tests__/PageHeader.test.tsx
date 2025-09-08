import { render, screen } from "@testing-library/react";
import { ReviewContext } from "../../context/reviewContext";
import PageHeader from "../page/PageHeader";
import "@testing-library/jest-dom";

/**
 * Unit test for PageHeader
 */
describe("PageHeader", () => {
  const mockContextValue = {
    name: "Test App",
    description: "This is a test description",
    appId: "",
    setAppId: jest.fn(),
    setName: jest.fn(),
    setDescription: jest.fn(),
  };

  const renderWithContext = () =>
    render(
      <ReviewContext.Provider value={mockContextValue}>
        <PageHeader />
      </ReviewContext.Provider>
    );

  it("renders app name from context", () => {
    renderWithContext();
    expect(screen.getByTestId("page-name")).toHaveTextContent(
      mockContextValue.name
    );
  });

  it("renders app description from context", () => {
    renderWithContext();
    expect(screen.getByTestId("page-description")).toHaveTextContent(
      mockContextValue.description
    );
  });

  it("renders an avatar element", () => {
    renderWithContext();
    expect(screen.getByTestId("page-avatar")).toBeDefined();
  });
});
