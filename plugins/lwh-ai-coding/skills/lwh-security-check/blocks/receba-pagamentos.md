# Receba pagamentos

<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->

### Payments
- O que é: Receber dinheiro por um provedor de pagamento, para dados do cartão nunca passarem pelo seu app.
- Aplica-se quando: o app recebe pagamentos.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Dados do cartão vão direto ao provedor de pagamento, e o app nunca recebe nem guarda um número de cartão. Um pagamento em modo de teste se completa de ponta a ponta.

### Webhook fulfilment
- O que é: Liberar o que foi comprado só quando o provedor de pagamento confirma o pagamento.
- Aplica-se quando: o app recebe pagamentos.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: O acesso é liberado quando o webhook assinado do provedor chega, não quando o navegador retorna. Um webhook falso é recusado, e um repetido libera uma vez.

### Subscriptions
- O que é: Cobrar numa agenda, e dar ou remover acesso conforme a assinatura muda.
- Aplica-se quando: o app vende assinaturas.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Assinar, renovar, cancelar e expirar cada um muda o acesso do usuário corretamente, guiado pelos eventos do provedor em modo de teste.

### Failed payments
- O que é: Tratar uma renovação que não passa: avisar o usuário, esperar, depois remover o acesso.
- Aplica-se quando: o app vende assinaturas.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Uma renovação falha marca a conta como em atraso, avisa o usuário e remove o acesso depois do período de tolerância.

### Money as cents
- O que é: Guardar valores como números inteiros da menor unidade, como centavos, para evitar erros de arredondamento.
- Aplica-se quando: o app guarda ou calcula dinheiro.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Valores são guardados e calculados como inteiros da menor unidade, como centavos. Um teste soma 10 centavos e 20 centavos e obtém exatamente 30, e um total de muitos itens não tem desvio de arredondamento.
