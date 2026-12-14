import '@testing-library/jest-dom/vitest'
import axios from 'axios'
import { afterAll, afterEach, beforeAll } from 'vitest'
import { server } from './mocks/node.js'

// Utiliser fetch pour les requêtes Axios dans l'environnement jsdom.
axios.defaults.adapter = 'fetch'

beforeAll(() => server.listen({ onUnhandledFrame: 'error' }))
afterEach(() => server.resetHandlers())
afterAll(() => server.close())
