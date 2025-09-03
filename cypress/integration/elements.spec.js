/// <reference types="cypress" />

describe('Work with basic elements', ()=> {
    before(() => {
        cy.visit('https://www.wcaquino.me/cypress/componentes.html')
    })
    beforeEach(() => {
        cy.reload()
    })

    it('Text', () => {
        

        cy.get('body')
            .should('contain', 'Cuidado')
        
        cy.get('.facilAchar')
           .should('contain' , 'Cuidado onde clica, muitas armadilhas...' )
           cy.get('.facilAchar')
           .should('have.text' , 'Cuidado onde clica, muitas armadilhas...' )
        
    })
    it('Links', () => {

        cy.get('a[href="#"]')
            .click()
        cy.get('#resultado')
            .should('have.text' , 'Voltou!')
        
    })
    it('Text Fields', () => {
        cy.get('#formNome')
            .type('Cypress Test')
        cy.get('#formNome')
                .should('value' , 'Cypress Test')

        cy.get('#elementosForm\\:sugestoes')
            .type('textarea')
        cy.get('#elementosForm\\:sugestoes')
            .should('value' , 'textarea')
        
        cy.get('#formSobrenome')
            .type('Test12345{backspace}{backspace}')
            .should('value' , 'Test123')

            cy.get('#elementosForm\\:sugestoes')
                .clear()
                .type('Erro{selectall}acerto' , {delay: 100})
                .should('value' , 'acerto')

    })

    it('RadioButton' , () => {

        cy.get('#formSexoFem')
            .click()
            .should('be.checked')
        cy.get('#formSexoMasc')
            .should('not.be.checked')
    })

    it('Checkbox' , () => {
        cy.get('[name=formComidaFavorita]')
            .click({multiple: true})
            .should('be.checked')

    })

    it.only('ComboBox' , () => {
        cy.get('#formEscolaridade')
            .select('2graucomp')
            .should('value', '2graucomp')

        cy.get('[data-test=dataEscolaridade] option')
            .should('have.length' , 8)

        cy.get('[data-test=dataEscolaridade] option').then($arr => {
            const values = []
            $arr.each(function() {
                values.push(this.innerHTML)
            })
            expect(values).include.members(["Superior", "Mestrado"])
        })


    })

    it.only('Combo Multiplo' , () => {
        cy.get('[data-testid="dataEsportes"]')
            .select(['natacao' , 'Corrida'])
            
        cy.get('[data-testid="dataEsportes"]').then($el => {
           expect($el.val()).to.have.deep.equal(['natacao' , 'Corrida'])
           expect($el.val()).to.have.length(2) 
    
        cy.get('[data-testid="dataEsportes"]')
            .invoke('val')
            .should('eql', ['natacao' , 'Corrida'])

            })
    })



})