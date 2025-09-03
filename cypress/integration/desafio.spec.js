/// <reference types="cypress" />



describe('Desafio', ()=> {
    before(() => {
        cy.visit('https://www.wcaquino.me/cypress/componentes.html')
    })
    beforeEach(() => {
        cy.reload()
    })

    it('Formulário vazio' , () => {
        cy.get('#formCadastrar').click()

        cy.on('window:alert' , msg => {
            expect(msg).be.equal('Nome eh obrigatorio')
        })

    })
    it('Preencher Nome' , () => {
        cy.get('#formNome').type('Luiz')
        cy.get('#formCadastrar').click()

        cy.on('window:alert' , msg =>{
            expect(msg).be.equal('Sobrenome eh obrigatorio')
        })

    })
    it('Preencher Nome e Sobrenome' , () => {
        cy.get('#formNome').type('Luiz')
        cy.get('#formSobrenome').type('Castro')
        cy.get('#formCadastrar').click()

        cy.on('window:alert' , msg =>{
            expect(msg).be.equal('Sexo eh obrigatorio')
        })

    })
    it('Preencher Nome, Sobrenome e Sexo' , () => {
        cy.get('#formNome').type('Luiz')
        cy.get('#formSobrenome').type('Castro') 
        cy.get('#formSexoMasc').click() 
            .should('be.checked')
        cy.get('#formSexoFem')
            .should('not.be.checked')
        cy.get('#formCadastrar').click()

        cy.get('#resultado')
            .find('span')
            .should('contain', 'Cadastrado!')

    })


})
