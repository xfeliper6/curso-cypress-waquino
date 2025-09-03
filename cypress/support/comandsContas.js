import loc from './locators'

Cypress.Commands.add('acessarMenuConta', ()=> {
    cy.get(loc.MENU.SETTINGS).click()
    cy.get(loc.MENU.CONTAS).click()
})

Cypress.Commands.add('inserirConta', conta => {
    cy.get(loc.TELA_CONTAS.NOME).type('Conta de teste')
    cy.get(loc.TELA_CONTAS.BTN_SALVAR).click()

})

