describe('Planification d’une recette', () => {
  it('ajoute la recette au planning et ses ingrédients à la liste de courses', () => {
    // Le calendrier peut différer des notifications de redimensionnement.
    // Toutes les autres exceptions continuent à faire échouer ce test.
    cy.on('uncaught:exception', (error) => {
      if (error.message.includes('ResizeObserver loop completed with undelivered notifications.')) {
        return false
      }
    })
    const today = new Date()
    const date = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, '0'),
      String(today.getDate()).padStart(2, '0'),
    ].join('-')
    const recipe = {
      idMeal: '52874',
      strMeal: 'Beef and Mustard Pie',
      strMealThumb: '/src/assets/hero.png',
      strIngredient1: 'Beef',
      strMeasure1: '1 kg',
    }

    // Le scénario reste indépendant de la disponibilité de TheMealDB.
    cy.intercept('GET', '**/list.php?c=list', {
      meals: [{ strCategory: 'Beef' }],
    })
    cy.intercept('GET', '**/filter.php?c=Beef', {
      meals: [recipe],
    }).as('recipes')
    cy.intercept('GET', `**/lookup.php?i=${recipe.idMeal}`, {
      meals: [recipe],
    }).as('recipeDetails')

    cy.visit('http://localhost:5173/RecipeI7/', {
      onBeforeLoad(win) {
        win.localStorage.removeItem('planned-recipes')
      },
    })
    cy.wait('@recipes')
    cy.contains('article', recipe.strMeal).within(() => {
      cy.contains('button', 'Planifier').click()
    })
    cy.wait('@recipeDetails')

    cy.get('dialog[aria-labelledby="planning-title"]').should('be.visible').within(() => {
      // Cliquer sur un champ required ne renseigne pas sa valeur.
      cy.get('input[name="date"]').type(date).should('have.value', date)
      cy.contains('button', 'Valider').should('be.enabled').click()
    })
    cy.get('dialog[aria-labelledby="planning-title"]').should('not.exist')

    cy.get('a[href="#/liste-de-courses"]').click()
    cy.contains('li', 'Beef').within(() => {
      cy.contains(`Recette : ${recipe.strMeal}`).should('be.visible')
      cy.get('input[type="text"]').should('have.value', '1 kg')
      cy.get('input[type="date"]').should('have.value', date)
    })

    cy.get('a[href="#/planning"]').click()
    cy.contains('[role="button"]', recipe.strMeal).scrollIntoView().should('be.visible').click()
    cy.get('dialog[aria-labelledby="confirm-title"]').should('be.visible').within(() => {
      cy.contains(recipe.strMeal).should('be.visible')
      cy.contains('button', 'Annuler').click()
    })
    cy.get('dialog[aria-labelledby="confirm-title"]').should('not.exist')
  })
})
