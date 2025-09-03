describe('Dinamic tests', ()=> {
    beforeEach(() => {
        cy.visit('https://www.wcaquino.me/cypress/componentes.html')
    })

    

    const foods = ['Carne', 'Frango' , 'Pizza' , 'Vegetariano']   
    
    
    foods.forEach(food => {
        it(`Cadastro com a comida ${food}`, () => {
            cy.get('#formNome').type('Chupeta')
            cy.get('#formSobrenome').type('Chups')
            cy.get(`[name=formSexo][value=M]`).click()
            cy.xpath(`//label[contains(., '${food}')]/../input`).click()
            cy.get('#formEscolaridade').select('Doutorado')
            cy.get('#formEsportes').select('Corrida')
            cy.get('#formCadastrar').click()
            cy.get('#resultado')
                .should('contain' , 'Cadastrado!')
    })
            

    })

    it.only('Deve selecionar todos usando o Each', () =>  {
        cy.get('#formNome').type('Chupeta')
        cy.get('#formSobrenome').type('Chups')
        cy.get(`[name=formSexo][value=M]`).click()

        cy.get(`[name=formComidaFavorita]`).each($el =>{
            if($el.val() != 'vegetariano')
        //    $el.click()
            cy.wrap($el).click()
        })

        cy.get('#formEscolaridade').select('Doutorado')
        cy.get('#formEsportes').select('Corrida')
        cy.get('#formCadastrar').click()
        cy.get('#resultado')
            .should('contain' , 'Cadastrado!')



    })

    
})

