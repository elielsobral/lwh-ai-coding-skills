# Funcionalidades que usuários esperam

<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->

### File uploads
- O que é: Deixar usuários enviar arquivos e recuperá-los depois.
- Aplica-se quando: usuários enviam arquivos.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Um arquivo válido é enviado e pode ser aberto de novo. Um arquivo grande demais ou do tipo errado é recusado com uma mensagem clara.

### Full-text search
- O que é: Deixar usuários encontrar itens pelas palavras dentro deles.
- Aplica-se quando: usuários buscam o conteúdo do app.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: A busca encontra itens por palavras no texto, trata zero resultados e retorna só o que este usuário pode ver.

### Realtime updates
- O que é: Mostrar mudanças na tela conforme acontecem, sem atualizar.
- Aplica-se quando: mudanças precisam aparecer sem atualizar.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Uma mudança feita numa janela aparece em outra em segundos sem atualizar, e a conexão se recupera depois de cair.

### Scheduled jobs
- O que é: Rodar trabalho em horários definidos, como um relatório noturno.
- Aplica-se quando: algum trabalho roda num relógio.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: O job roda no horário, uma execução repetida ou sobreposta não faz trabalho dobrado, e uma falha é registrada.

### Admin panel
- O que é: Uma área privada onde a equipe gerencia os dados do app.
- Aplica-se quando: o plano nomeia um papel de equipe ou administrador que gerencia os dados do app.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Só admins conseguem abrir a área de administração. Um usuário comum é recusado em toda página e ação de admin.
