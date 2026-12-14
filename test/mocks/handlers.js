import { http, HttpResponse } from 'msw/http'

const baseUrl = 'https://www.themealdb.com/api/json/v1/1'

export const meals = [
  {
    idMeal: 'tartiflette-1',
    strMeal: 'Tartiflette',
    strMealThumb: '/tartiflette.jpg',
    strCategory: 'Pork',
    strInstructions: 'Préchauffer le four à 200 °C.',
  },
]

export const handlers = [
  http.get(`${baseUrl}/filter.php`, () => HttpResponse.json({ meals })),
  http.get(`${baseUrl}/lookup.php`, () => HttpResponse.json({ meals })),
]
