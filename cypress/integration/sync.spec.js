/// <reference types="cypress" />

describe('Esperas...' , ()=> {

    before(() => {
        cy.visit('https://www.wcaquino.me/cypress/componentes.html')
    })
    beforeEach(()=> {
        cy.reload()
    })

    it('Deve aguardar elemento estar disponível', () => {

        cy.get('#buttonDelay')
            .click()
        cy.get('#novoCampo')
            .type('Funciona...')
    it('Deve fazer retrys', () => {
        cy.get('#novoCampo').should('not.exist')
        cy.get('#buttonDelay').click()
        cy.get('#novoCampo').should('not.exist')
        cy.get('#novoCampo').should('exist')
        cy.get('#novoCampo').type('Funciona...')
        
            })

    })

    it('Deve fazer retrys', () => {
        cy.get('#novoCampo').should('not.exist')
        cy.get('#buttonDelay').click()
        cy.get('#novoCampo').should('not.exist')
        cy.get('#novoCampo')
            .should('exist')
            .type('Funciona')

    })

    it('Uso do Find', () => {
        cy.get('#buttonList')
            .click()

        cy.get('#Lista li')
            .find('span')
            .should('contain' , 'Item 1')

        cy.get('#Lista li span')
            .should('contain' , 'Item 2')
    })

    it('Uso do timeout(menor que do sistema- Causou erro para demo)', () => {
        cy.get('#buttonDelay')
            .click()
        cy.get('#novoCampo', {timeout: 1000}).should('exist')
       // cy.get('#novoCampo').should('exist')
    })

    it('Uso do timeout', () => {
        cy.get('#buttonListDOM')
            .click()
        cy.get('#Lista li span' , {timeout: 7000})
            .should('contain' , 'Item 2')
    })

    it('Uso do wait', () => {
        cy.get('#buttonListDOM')
            .click()
        cy.wait(7000)
        cy.get('#Lista li span')
            .should('contain' , 'Item 2')
    })

    it('Retry click', () => {
        cy.get('#buttonCount')
            .click()
            .click()
            .should('value', '111')
    })

    it.only('Should vs Then', () => {
        cy.get('#buttonListDOM')
            .click()
        cy.get('#Lista li span').then($el => {
            expect($el).have.length(1)
            //console.log($el)
            cy.get('#buttonList')
                
        })

    })

})
