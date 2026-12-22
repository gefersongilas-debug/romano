# Romano Odontologia | LP03 — Prótese protocolo

Entrega para revisão e futura publicação. Extraia este ZIP diretamente na raiz do repositório romano-main. A pasta `lp03/` contém todos os estilos, scripts e assets próprios. Acesse `/lp03/` em um servidor estático. Exemplo local, a partir da raiz do repositório:

```sh
python3 -m http.server 8080
```

Acesse http://localhost:8080/lp03/ e http://localhost:8080/lp03/obrigado/.

## Fontes e escolhas

- Copy aprovada: `inputs/2026/12/chats/LP Prótese.md`. As 11 dobras seguem a ordem e os textos do anexo. Revisão v2: CTA do FAQ após as nove perguntas, CTA da experiência após o vídeo, localização após o box de agendamento e retirada das legendas de revisão clínica. A comparação automatizada encontrou 127 trechos da copy em sequência, com as exceções autorizadas de formulário e instruções editoriais. A página de obrigado usa as frases aprovadas.
- Identidade: CSS, tipografia Palanquin/Open Sans, logotipo, caixas, navegação, rodapé, botões verdes e fundos da LP02 em `romano-lp02-completo-github.zip` e mídia de `romano-lp02-atualizado.zip`. Paleta herdada: azul #0a2232, #102c41 e #17394e, verde #12745e, menta #88e5c7, branco.
- Conceito: a segurança de ter dentes fixos, com prova visual do caso e jornada de tratamento.
- Hero v2: retrato real do acervo `7. Fotos/Antes e depois/Maria Clotildes - 72 anos - Protocolo - Branca.jpg` ([Drive](https://drive.google.com/file/d/18uh61MmoUFeEhvFY9iRcD91vV5oIQ_yc/view)). A paciente adulta idosa sorri espontaneamente, coerente com a confiança de ter dentes fixos. Recortes independentes WebP desktop (1080×900) e mobile (888×480), sem alteração de dentes ou traços faciais. O arquivo está fora da pasta `Não usar`. A autorização pública e a validação técnica da mídia clínica continuam pendentes.
- O vídeo do especialista veio de `Vídeos/GERAL/Reelscriativo - caso protocolo.MOV` ([Drive](https://drive.google.com/file/d/1F5VWTUnQLEhuapE7HLbskULt146fhNQy/view)). Conversão para MP4 H.264/AAC, preservando conteúdo e proporção. Controle de reprodução manual, com poster. Validar uso de imagens clínicas antes de liberar.
- Avaliações do Google: trechos do HTML LP02 comparados com as cinco capturas de 03/09/2026 na [pasta Avaliações Google](https://drive.google.com/drive/folders/1tKMyDsc6dyGzhR0zfcLIsAG7iifo6Llz). São avaliações sobre a clínica; sem atribuição específica a prótese protocolo.
- Os demais retratos e fotos da estrutura, família, endereço e dados de rodapé foram herdados da LP02. O texto institucional redundante do rodapé foi reduzido ao nome da clínica.
- Não havia projeto Romano identificado nas fontes de projeto autorizadas nesta execução e não havia MAPA.md local. O design aprovado da LP02 foi a referência de identidade.

## Conversão

Os botões abrem o WhatsApp (31) 99097-0149 com a mensagem: “Olá! Vi seu anúncio do google e gostaria de mais informações sobre prótese protocolo.”

A copy do anexo previa dois formulários. A decisão anterior de conversão direta via WhatsApp foi herdada: as instruções de preenchimento, os três campos e o envio por formulário foram omitidos. Mantidos os títulos e botões. A frase de privacidade foi adaptada de “Ao enviar seus dados,” para “Ao enviar uma mensagem pelo WhatsApp,”, preservando o restante integralmente. Não existe coleta de dados por formulário nem envio a CRM. A confirmação “Já enviei a mensagem” aparece após o clique e leva a `/lp03/obrigado/` se o visitante confirmar o envio. O WhatsApp não retorna confirmação técnica de entrega da mensagem. A página de obrigado contém o botão “Fale com nossa equipe”.

A política de privacidade rascunho da LP02 foi adaptada ao fluxo WhatsApp. Precisa de aprovação da clínica. Não atribuir uma integração ou coleta inexistente à página.

## Publicação futura

1. Anna Carlota aprova a LP03, com validação técnica e autorizações para a foto clínica e o vídeo. Os avisos editoriais foram removidos da página conforme pedido, e as validações continuam necessárias antes da publicação.
2. Validar política de privacidade e dados de contato.
3. Validar acesso ao DNS e infraestrutura de hospedagem com cliente e equipe técnica.
4. Configurar HTTPS para `lp.romanodontologia.com.br` e rota `/protocolo` para servir o HTML da `/lp03/`. Os assets e subpáginas usam caminhos absolutos sob `/lp03/`; manter essas rotas acessíveis no mesmo domínio. Validar canonical, metadados e rotas finais conforme a configuração escolhida.
5. Liberar indexação do HTML principal somente após aprovação. A página de obrigado e a política em rascunho permanecem noindex.
6. Testar envio real por WhatsApp e fluxo de atendimento após apontamento. Acrescentar mensuração somente após definição da equipe de mídia.

Sem publicação, sem alterações no DNS e sem alteração fora de `lp03/` no repositório.

## Revisão v2 — substituição de assets

- Novos: `assets/hero-protocolo-retrato-desktop-v2.webp` e `assets/hero-protocolo-retrato-mobile-v2.webp`.
- Sem referência na versão nova: `assets/romano-antes-depois-transparente-desktop-v2.png` e `assets/romano-antes-depois-transparente-mobile-v2.png`. Podem ser removidos da pasta desta LP após extrair o ZIP; não remova assets compartilhados da LP02.
- A janela pós-clique do WhatsApp é um componente de interface herdado, externo à copy original, e permanece conforme a decisão anterior.
- Sem projeto Romano autorizado nas fontes desta execução e sem MAPA.md local. Identidade existente da LP02 mantida.
