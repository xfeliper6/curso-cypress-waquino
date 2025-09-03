/// <reference types="cypress" />

import loc from '../..//support/locators'
import '../..//support/comandsContas'
import '../..//support/commandsMovimentacao'

describe('Should test at a functional level', ()=> {
    before(() => {
        cy.login('rdsantos.felipe@gmail.com' , '159753')
        cy.resetApp()
        //cy.visit('https://barrigareact.wcaquino.me/')
        //cy.get(loc.LOGIN.USER).type('rdsantos.felipe@gmail.com') 
        //cy.get(loc.LOGIN.PASSWORD).type('159753')
        //cy.get(loc.LOGIN.BTN_LOGIN).click()
        //cy.get(loc.MESSAGE).should('contain' , 'Bem vindo')

    })

    beforeEach(()=> {
        cy.get(loc.MENU.HOME)
        cy.resetApp()
    })

    it('Should create an account' , ()=> {
        cy.acessarMenuConta()
        cy.inserirConta('Conta de teste')
        cy.get(loc.MESSAGE).should('contain', 'Conta inserida com sucesso!')
        
    } )

    it('Should edit an account' , ()=> {
        cy.acessarMenuConta()
        cy.xpath(loc.TELA_CONTAS.FN_XP_BTN_ALTERAR('Conta para alterar')).click()
        cy.get(loc.TELA_CONTAS.NOME).clear().type('Conta de teste 01')
        cy.get(loc.TELA_CONTAS.BTN_SALVAR).click()
        cy.get(loc.MESSAGE).should('contain', 'Conta atualizada com sucesso')
    })

    it('Should not create an account with same name' , ()=> {
        cy.acessarMenuConta()
        cy.get(loc.TELA_CONTAS.NOME).type('Conta mesmo nome')
        cy.get(loc.TELA_CONTAS.BTN_SALVAR).click()
        cy.get(loc.MESSAGE).should('contain', 'Erro')

    })

    it('Should create a transaction', ()=> {
        cy.acessarMenuMovimentacao()
        //cy.get(loc.MOVIMENTACAO.BTN_RECEITA).click()
        //cy.get(loc.MOVIMENTACAO.DATA_TRANSAÇÃO)
        //cy.get(loc.MOVIMENTACAO.DATA_PAGAMENTO)
        cy.get(loc.MOVIMENTACAO.DESCRICAO).type('Pagamento Dezembro')
        cy.get(loc.MOVIMENTACAO.VALOR).type('2000')
        cy.get(loc.MOVIMENTACAO.INTERESSADO).type('Chaves')
        cy.get(loc.MOVIMENTACAO.CONTA_ALTERAR)
           .select('Conta para movimentacoes')
        cy.get(loc.MOVIMENTACAO.BTN_STATUS).click()
        cy.get(loc.MOVIMENTACAO.BTN_SALVAR).click()
        cy.get(loc.MESSAGE).should('contain', 'Movimentação inserida com sucesso')
        cy.get(loc.EXTRATO.LINHAS).should('have.length', 7)
        cy.xpath(loc.EXTRATO.FN_XP_BUSCA_ELEMENTO('Pagamento Dezembro', '2.000')).should('exist')
    })

    it('Should get balance' , ()=> {
        cy.get(loc.MENU.HOME).click()
        //cy.xpath(loc.SALDO.FN_XP_SALDO_CONTA('Conta para saldo')).should('contain' , '534,00')
        cy.get(loc.MENU.EXTRATO).click()
        cy.xpath(loc.EXTRATO.FN_XP_ALTERAR_ELEMENTO('Movimentacao 1, calculo saldo')).click()
        cy.wait(4000)
        //cy.get(loc.MOVIMENTACAO.DESCRICAO).should('have.value', 'Movimentacao 1, calculo saldo')
        cy.get(loc.MOVIMENTACAO.BTN_STATUS).click()
        cy.xpath(loc.EXTRATO.XP_BTN_SALVAR).click()
        cy.get(loc.MENU.HOME).click()
        cy.xpath(loc.SALDO.FN_XP_SALDO_CONTA('Conta para saldo')).should('contain' , '4.034,00')


    })

    it('Should remove a transaction' , ()=> {
        cy.get(loc.MENU.EXTRATO).click()
        cy.xpath(loc.EXTRATO.FN_XP_REMOVER_ELEMENTO('Movimentacao para exclusao')).click()
        cy.get(loc.MESSAGE).should('contain' , 'sucesso')



    })



})