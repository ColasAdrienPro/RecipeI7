import { test, expect, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import RecipeList from '../../src/components/RecipeList'

vi.mock('@tanstack/react-query', () => ({
  useQuery: () => ({
    data: [{
      idMeal: 'tartiflette-1',
      strMeal: 'Tartiflette',
      strMealThumb: '/tartiflette.jpg',
    }],
    isPending: false,
    isError: false,
  }),
}))

test('le lien du plat est present apres un clic sur le plat', () => {
  render(
    <MemoryRouter>
      <RecipeList category="Pork" />
    </MemoryRouter>,
  )

  fireEvent.click(screen.getByText('Tartiflette'))

  expect(screen.getByRole('link', { name: /Tartiflette/ })).toBeInTheDocument()
})
