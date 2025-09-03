const locators = {
    LOGIN: {
        USER: '[data-test=email]' ,
        PASSWORD: '[data-test=passwd]',
        BTN_LOGIN: '.btn'
    },
    MENU: {
        HOME: '[data-test=menu-home]',
        SETTINGS: '[data-test=menu-settings]',
        MOVIMENTAÇÃO: '[data-test=menu-movimentacao]',
        CONTAS: '[href="/contas"]',
        RESET: '[href="/reset"]',
        EXTRATO: '[data-test=menu-extrato]'
    },
    TELA_CONTAS: {
        NOME: '[data-test=nome]',
        BTN_SALVAR: '.btn',
        FN_XP_BTN_ALTERAR: nome => `//table//td[contains(.,'${nome}')]/..//i[@class='far fa-edit']` ,
    },
    MOVIMENTACAO: {
        BTN_RECEITA: '[data-test=tipo-receita]',
        BTN_DESPESA: '[data-test=tipo-despesa]',
        DATA_TRANSAÇÃO: '[data-test=data-transacao]',
        DATA_PAGAMENTO: '[data-test=data-pagamento]',
        DESCRICAO: '[data-test=descricao]',
        VALOR: '[data-test=valor]',
        INTERESSADO: '[data-test=envolvido]',
        CONTA_ALTERAR: '[data-test=conta]',
        BTN_STATUS:'[data-test=status]',
        BTN_SALVAR:'.btn-primary'
    },
    EXTRATO: {
        LINHAS: '.list-group > li',
        FN_XP_BUSCA_ELEMENTO: (desc, value) => `//span[contains(., '${desc}')]/following-sibling::small[contains(., '${value}')]`,
        FN_XP_REMOVER_ELEMENTO: conta => `//span[contains(.,'${conta}')]/../../..//i[@class='far fa-trash-alt']`,
        FN_XP_ALTERAR_ELEMENTO: conta => `//span[contains(.,'${conta}')]/../../..//i[@class='fas fa-edit']`,
        XP_BTN_SALVAR: `//button[contains(., 'Salvar')]`

    },
    SALDO: {
        FN_XP_SALDO_CONTA: nome => `//td[contains(.,'${nome}')]/following-sibling::td[contains(.,'4.034,00')]`
    },
    MESSAGE: '.toast-message',


}

export default locators;