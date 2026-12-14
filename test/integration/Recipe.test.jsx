import { test, expect, describe } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MemoryRouter, Route, Routes } from "react-router";
import Recipe from "../../src/pages/Recipe";
import RecipeList from "../../src/components/RecipeList";

describe("Recette : test d'intégration", () => {
  test("affiche la recette correspondant au plat sur lequel on clique", async () => {
    const queryClient = new QueryClient({
      defaultOptions: {
        queries: { retry: false, gcTime: 0 },
      },
    });

    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={["/"]}>
          <Routes>
            <Route path="/" element={<RecipeList category="Pork" />} />
            <Route path="/recette/:id" element={<Recipe />} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>,
    );

    fireEvent.click(await screen.findByRole("link", { name: /Tartiflette/ }));

    expect(await screen.findByText(/Préchauffer le four à 200 °C/)).toBeInTheDocument();
  });
});
