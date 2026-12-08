# Desempenho · meça primeiro

<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->

### Profiling
- O que é: Medir onde o tempo realmente vai antes de tentar acelerar qualquer coisa.
- Aplica-se quando: algo está lento e a causa é desconhecida.
- Estágio: with-users
- Tipo: practice

### Latency percentiles
- O que é: Medir quão lentos são os pedidos mais lentos, não só a média.
- Aplica-se quando: a velocidade precisa ser medida sob tráfego real.
- Estágio: at-scale
- Tipo: practice

### Load testing
- O que é: Enviar tráfego falso pesado para achar o ponto de quebra antes dos usuários reais.
- Aplica-se quando: um pico de tráfego é esperado.
- Estágio: at-scale
- Tipo: practice

### Core Web Vitals
- O que é: As medidas do Google de quão rápida e estável uma página web parece aos visitantes.
- Aplica-se quando: páginas web públicas vão ao ar.
- Estágio: go-live
- Tipo: checkable

### Slow-query monitoring
- O que é: Registrar consultas ao banco que demoram demais, para poderem ser corrigidas.
- Aplica-se quando: o banco está sob uso real.
- Estágio: with-users
- Tipo: checkable
