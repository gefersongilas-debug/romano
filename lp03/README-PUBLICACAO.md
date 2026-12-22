# Romano Odontologia | LP03 — Prótese protocolo

Entrega para revisão e futura publicação. Extraia este ZIP diretamente na raiz do repositório romano-main. A pasta `lp03/` contém todos os estilos, scripts e assets próprios. Acesse `/lp03/` em um servidor estático. Exemplo local, a partir da raiz do repositório:

```sh
python3 -m http.server 8080
```

Acesse http://localhost:8080/lp03/ e http://localhost:8080/lp03/obrigado/.

## Fontes e escolhas

- Copy aprovada: `inputs/2026/12/chats/LP Prótese.md`. As 11 dobras seguem a ordem e os textos do anexo. A página de obrigado usa as frases aprovadas.
- Identidade: CSS, tipografia Palanquin/Open Sans, logotipo, caixas, navegação, rodapé, botões verdes e fundos da LP02 em `romano-lp02-completo-github.zip` e mídia de `romano-lp02-atualizado.zip`. Paleta herdada: azul #0a2232, #102c41 e #17394e, verde #12745e, menta #88e5c7, branco.
- Conceito: a segurança de ter dentes fixos, com prova visual do caso e jornada de tratamento.
- O caso da hero é o mesmo acervo da LP02, identificado como prótese protocolo no HTML anterior. Foram reutilizados os PNGs transparentes v2 específicos de desktop e mobile. A indicação de tratamento e autorização pública aguardam validação técnica.
- O vídeo do especialista veio de `Vídeos/GERAL/Reelscriativo - caso protocolo.MOV` ([Drive](https://drive.google.com/file/d/1F5VWTUnQLEhuapE7HLbskULt146fhNQy/view)). Conversão para MP4 H.264/AAC, preservando conteúdo e proporção. Controle de reprodução manual, com poster. Validar uso de imagens clínicas antes de liberar.
- Avaliações do Google: trechos do HTML LP02 comparados com as cinco capturas de 03/09/2026 na [pasta Avaliações Google](https://drive.google.com/drive/folders/1tKMyDsc6dyGzhR0zfcLIsAG7iifo6Llz). São avaliações sobre a clínica; sem atribuição específica a prótese protocolo.
- Os demais retratos e fotos da estrutura, família, endereço e dados de rodapé foram herdados da LP02. O texto institucional redundante do rodapé foi reduzido ao nome da clínica.
- Não havia projeto Romano identificado nas fontes de projeto autorizadas nesta execução e não havia MAPA.md local. O design aprovado da LP02 foi a referência de identidade.

## Conversão

Os botões abrem o WhatsApp (31) 99097-0149 com a mensagem: “Olá! Vi seu anúncio do google e gostaria de mais informações sobre prótese protocolo.”

A copy do anexo previa dois formulários. A decisão anterior de conversão direta via WhatsApp foi herdada: as instruções de preenchimento, os três campos e o envio por formulário foram omitidos. Mantidos os títulos, botões e texto de autorização do anexo. Não existe coleta de dados por formulário nem envio a CRM. A confirmação “Já enviei a mensagem” aparece após o clique e leva a `/lp03/obrigado/` se o visitante confirmar o envio. O WhatsApp não retorna confirmação técnica de entrega da mensagem. A página de obrigado contém o botão “Fale com nossa equipe”.

A política de privacidade rascunho da LP02 foi adaptada ao fluxo WhatsApp. Precisa de aprovação da clínica. Não atribuir uma integração ou coleta inexistente à página.

## Publicação futura

1. Anna Carlota aprova a LP03, com validação técnica e autorizações para a foto clínica e o vídeo. Remover os avisos de revisão somente após essas validações.
2. Validar política de privacidade e dados de contato.
3. Validar acesso ao DNS e infraestrutura de hospedagem com cliente e equipe técnica.
4. Configurar HTTPS para `lp.romanodontologia.com.br` e rota `/protocolo` para servir o HTML da `/lp03/`. Os assets e subpáginas usam caminhos absolutos sob `/lp03/`; manter essas rotas acessíveis no mesmo domínio. Validar canonical, metadados e rotas finais conforme a configuração escolhida.
5. Liberar indexação do HTML principal somente após aprovação. A página de obrigado e a política em rascunho permanecem noindex.
6. Testar envio real por WhatsApp e fluxo de atendimento após apontamento. Acrescentar mensuração somente após definição da equipe de mídia.

Sem publicação, sem alterações no DNS e sem alteração fora de `lp03/` no repositório.
