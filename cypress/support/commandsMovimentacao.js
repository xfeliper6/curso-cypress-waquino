import loc from './locators'

Cypress.Commands.add('acessarMenuMovimentacao', ()=> {
    cy.get(loc.MENU.MOVIMENTAÇÃO).click()
})

Cypress.Commands.add('inserirMovimentacao', ()=> {
    
})