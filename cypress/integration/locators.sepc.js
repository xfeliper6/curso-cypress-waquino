/// <reference types="cypress" />



describe('Locators', ()=> {
    before(() => {
        cy.visit('https://www.wcaquino.me/cypress/componentes.html')
    })
    beforeEach(() => {
        cy.reload()
    })

    it('Using JQuery selector', ()=> {
        cy.get('table#tabelaUsuarios tbody tr:eq(0) td:nth-child(3) input') 
        cy.get("[onclick*='Francisco']")
    //    cy.get('#tabelaUsuarios td:contains(\'Doutorado\' ):eq(0) ~ td:eq(3) input')

    })

    it('xpath', () => {
        cy.xpath("//input[contains(@onclick , 'Francisco')]").click() 
        cy.xpath("//table[@id='tabelaUsuarios']//td[contains(. , 'Francisco')]/following-sibling::td/input[@type='button']")
        cy.xpath("//table[@id='tabelaUsuarios']//td[contains(. , 'Francisco')]/..//input[@type='text']").click()

        cy.xpath("//table[@id='tabelaUsuarios']//td[contains(. , 'Doutorado')][2]/..//input[@type='button']")
        cy.xpath("//td[contains(. , 'Usuario A')]/following-sibling::td[contains(., 'Mestrado')]/..//input[@type='text']")
            .type('agora o xpath')


        
    })
})