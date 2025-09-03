/// <reference types="cypress" />

describe('Cypress basics', () => {
    it.only('Should visit a page and assert title' , () => {
        cy.visit('https://www.wcaquino.me/cypress/componentes.html')

        cy.title().then(title => {
            console.log(title)
        })
        
    //       cy.title()
    //        .should('equal' , 'Campo de Treinamento')
    //        .should('contain' , 'Campo')
        
        cy.title()
            .should('equal' , 'Campo de Treinamento')
            .and('contain' , 'Campo').debug()

        let syncTitle 

        cy.title().then(title => {
            console.log(title)

            cy.get('#formNome').type(title)

            syncTitle = title
        })

        cy.get('[data-cy=dataSobrenome]').then($el => {
            $el.val(syncTitle)
        })

        cy.get('#elementosForm\\:sugestoes').then($el => {
            cy.wrap($el).type(syncTitle)
        })

    }) 

    it('Should find and interact with an element' , () => {
        cy.visit('https://www.wcaquino.me/cypress/componentes.html')
        cy.contains('h3', 'Campo de Treinamento')
        cy.get('#buttonSimple')
            .click()
            .should('have.value' , 'Obrigado!')
            
    })


})