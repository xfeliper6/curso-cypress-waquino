describe('Dinamic tests', ()=> {
    beforeEach(() => {
        cy.visit('https://www.wcaquino.me/cypress/componentes.html')
    })

    it('Going back to past' , ()=> {
        

       

        const dt = new Date(2012, 3, 10, 15, 23, 50)
        
        cy.clock(dt.getTime())
        cy.get('#buttonNow').click()
        cy.get('#resultado > span').should('contain' , '10/04/2012')
    }) 

})