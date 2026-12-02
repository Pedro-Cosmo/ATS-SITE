# Auditoria institucional do site LIGATS e GEESFAR

Data: 20 de novembro de 2026. Publicação examinada: https://ats-site-eight.vercel.app/index.html. Código: pasta publico deste repositório. Alterações locais, sem commit, deploy ou mudanças no banco.

Foram corrigidos problemas confirmados de navegação, apresentação de conteúdo de teste e proteção do fluxo administrativo. Foram criadas três páginas informativas. A auditoria não constitui certificação jurídica ou declaração de conformidade integral com LGPD ou WCAG.

**Confirmação do responsável durante a tarefa:** artigos, TCCs e trabalhos acadêmicos têm licença garantida para publicação. Esta confirmação é aceita para o escopo e esses documentos não são tratados como pendência de autorização. Ela não foi estendida a fotografias de pessoas, marcas ou imagens avulsas.

## 1 Arquivos modificados

Os caminhos abaixo são relativos à raiz do projeto.

| Arquivo | Alteração |
| --- | --- |
| publico/assets/css/includes.css | Foco comum, link para pular conteúdo, estados hidden, menu móvel, alvos da paginação, contatos com quebra de linha, redução de movimento e estilos das páginas legais. |
| publico/assets/css/pages-publicas.css | Contraste da faixa verde clara e estilo dos títulos institucionais. |
| publico/assets/css/style-prin.css | Verde final do gradiente ligeiramente mais escuro para leitura dos textos claros. |
| publico/assets/data/noticias.json | Retirada dos dez exemplos de anime do fallback público; lista vazia sem notícia inventada. |
| publico/assets/js/auth.js | Falha de autorização interrompe módulos dependentes; conteúdo do painel só é revelado após sessão e is_admin; saída não é confirmada em caso de erro. |
| publico/assets/js/login.js | Destino após login limitado às seis rotas administrativas locais; erro de autorização mais genérico. |
| publico/assets/js/admin-form.js | Dependência explícita da autorização, inicialização após autenticação assíncrona, descrições de imagem, opção decorativa, título de tabela e nomes para campos de célula. |
| publico/assets/js/admin-membros.js | Dependência explícita de auth.js antes da inicialização. |
| publico/assets/js/admin-colaboradores.js | Dependência explícita de auth.js antes da inicialização. |
| publico/assets/js/admin-tccs.js | Dependência explícita de auth.js antes da inicialização. |
| publico/assets/js/include-partials.js | Menu desktop e móvel por teclado, estados expandidos, vínculo com submenus, Esc, fechamento ao sair e retorno do foco. |
| publico/assets/js/scripts-prin.js | Cards de notícias como links, IDs codificados, estado vazio e foco preservado na paginação. |
| publico/assets/js/noticia-blocos.js | Descrições editoriais e imagens decorativas, título de tabela, região rolável por teclado e validação de protocolo para documentos. |
| publico/assets/js/detalhe-noticia.js | Alternativa editorial da capa, estado indisponível e ausência de autoria sem inventar autor institucional. |
| publico/assets/js/detalhe-artigo.js | Estado não encontrado, identificação correta e IDs codificados. |
| publico/assets/js/lista-artigos.js | Documento com título no nome acessível, HTTP(S), abertura sem opener, imagem de fallback existente e foco na paginação. |
| publico/assets/js/lista-tccs.js | Mesmas correções de PDF, imagem e paginação. |
| publico/includes/header.html | Navegação nomeada e botão móvel vinculado ao menu. |
| publico/includes/footer.html | Links para Privacidade, Termos de Uso e Acessibilidade; ícones repetidos passam a decorativos. Copyright preservado. |
| publico/index.html | Main e h1, link para pular conteúdo, retirada das seis chamadas fictícias e da capa de anime, links de notícias e estado de carregamento. |
| publico/pages/noticias.html | Título principal, cards como links, retirada da capa e manchete de teste, paginação sem falso tablist e estado de carregamento. |
| publico/pages/artigos.html | Link para pular conteúdo, foco no main e retirada do script legado inativo duplicado. |
| publico/pages/teses.html | Link para pular conteúdo, foco no main e retirada do script legado inativo duplicado. |
| publico/pages/ensino.html | Main e h1, link para pular conteúdo e retirada de referência a imagem inexistente. |
| publico/pages/liga.html | Mesmas correções, com hierarquia dos subtítulos. |
| publico/pages/geesfar.html | Main e h1, link para pular conteúdo e hierarquia dos subtítulos. |
| publico/pages/pesquisa.html | Main e h1, link para pular conteúdo e substituição do quadro de medicamentos pela imagem institucional de Pesquisa existente. |
| publico/pages/extensao.html | Main e h1, link para pular conteúdo e substituição do quadro de gotejamento pela imagem institucional de Extensão existente. |
| publico/pages/coordenacao.html | Main e h1 e link para pular conteúdo. |
| publico/pages/marketing.html | Main e h1 e link para pular conteúdo. |
| publico/pages/editais.html | Main e h1 e link para pular conteúdo. |
| publico/pages/cursos-e-protocolos.html | Main, link para pular conteúdo e estado explícito em lugar da promessa Em breve. |
| publico/pages/producoes-cientificas.html | Mesmas correções de estrutura e disponibilidade. |
| publico/pages/colaboradores.html | Main e link para pular conteúdo. |
| publico/pages/membros.html | Main e link para pular conteúdo. |
| publico/pages/login.html | Main e link para pular conteúdo; labels e autocomplete existentes preservados. |
| publico/pages/artigo-template.html | Main, link para pular conteúdo e rótulos de artigo corrigidos. |
| publico/pages/noticias-template.html | Main e link para pular conteúdo. |
| publico/pages/admin.html | Main inicialmente oculto até autorização, link para pular conteúdo e descrição do salvamento atual no Supabase. |
| publico/pages/admin-noticias.html | Main protegido visualmente, link para pular conteúdo e descrição/opção decorativa da capa. |
| publico/pages/admin-artigos.html | Mesmas correções administrativas. |
| publico/pages/admin-tccs.html | Mesmas correções administrativas. |
| publico/pages/admin-membros.html | Main inicialmente oculto até autorização e link para pular conteúdo. |
| publico/pages/admin-colaboradores.html | Main inicialmente oculto até autorização e link para pular conteúdo. |
| tests/frontend-security.test.mjs | Quatro testes de regressão sem dependências novas. |
| AUDITORIA-INSTITUCIONAL.md | Este relatório. |

## 2 Páginas legais criadas

- publico/pages/privacidade.html: tratamento realmente identificado, fornecedores, sessão local, direitos, retenção e definições institucionais pendentes.
- publico/pages/termos-de-uso.html: finalidade acadêmica, propriedade intelectual, links, disponibilidade e contato; nota educacional discreta.
- publico/pages/acessibilidade.html: recursos, limites dos testes e canal institucional para barreiras.

Não foram criadas páginas comerciais, reembolso, entrega, banner ou Política de Cookies separada. Não foram inventados CNPJ, telefone, representante legal ou encarregado.

## 3 Dados pessoais encontrados

| Contexto | Dados e finalidade observados no código |
| --- | --- |
| Membros | Nome, cargo, setor, fotografia, supervisor_id, identificador e ordem. A página filtra ativo=true e monta o organograma. Não seleciona telefone ou e-mail pessoal. |
| Colaboradores | Nome, descrição e fotografia. A consulta pública seleciona apenas esses três campos. A descrição é livre e precisa de revisão editorial para evitar dados desnecessários. |
| Conteúdo acadêmico e notícias | Autores, orientador, curso, datas, palavras-chave e imagens; informações de autoria e divulgação institucional. |
| PDFs | Autoria, orientação, afiliação e, em artigos, contatos autorais e identificadores acadêmicos. Arquivos internos preservados. |
| Login | E-mail e senha enviados ao Supabase Auth; sessão e tokens gerenciados pelo SDK. A função is_admin decide autorização. |
| Infraestrutura | IP e informações técnicas são inerentes às requisições à hospedagem, CDN e Supabase; logs e seus prazos não constam do projeto. |

Não foi possível inspecionar o esquema real da tabela de administradores nem todos os dados do banco. Não há evidência suficiente para afirmar coleta excessiva nessa tabela. Nome/cargo/setor/foto são dados pessoais, sem classificação automática como dados sensíveis. Necessidade de publicar a hierarquia, descrições livres e prazo de manutenção dos perfis: decisão institucional, sem remoção automática.

## 4 Cookies e armazenamento do navegador

A busca no código não encontrou document.cookie, localStorage ou sessionStorage próprios da aplicação. O Supabase JS é inicializado com as opções padrão, que persistem a sessão administrativa no armazenamento local. Isso é tecnologia de autenticação, não analytics.

Na navegação pública limpa examinada, document.cookie estava vazio e localStorage/sessionStorage não continham chaves. Esta observação não substitui o teste de uma sessão real autenticada. Não foi inventado consentimento para autenticação necessária.

## 5 Trackers e dependências externas

Não foram encontrados Google Analytics, GTM, gtag, Meta Pixel, Hotjar, Clarity ou rastreadores equivalentes. Não foram adicionados.

| Serviço ou recurso | Uso e avaliação |
| --- | --- |
| Vercel | Hospedagem do site publicado. Logs, retenção e região dependem da conta e configuração. |
| esm.sh/@supabase/supabase-js@2 | Único import JavaScript remoto identificado no código. Necessário para Auth, consultas e Storage. O alias major não fixa uma versão exata; módulos transitivos não têm SRI declarado. Falha da CDN pode impedir os módulos dinâmicos. Mantido sem upgrade ou substituição não testada. |
| mmpgtisexctsruinodyp.supabase.co | Backend e Storage configurados. Consultas de leitura falharam com ENOTFOUND no ambiente de auditoria. Não é prova de indisponibilidade mundial nem de problema em RLS. |
| Instagram @ligats_ufrj | Link externo, sem widget ou pixel incorporado. O endereço respondeu HTTP 200 na verificação. target=_blank já tinha noopener noreferrer. |

Não há links ativos de Lattes no código auditado. UFRJ e FAETEC aparecem por marcas/referências locais; não foram inventados links institucionais adicionais. Carregar uma dependência externa não foi classificado, por si só, como violação de LGPD. O axe-core 4.10.3 foi usado apenas na sessão de testes, sem inclusão no site ou nas dependências do projeto.

## 6 Formulários encontrados

Público: somente login administrativo, com labels, required, autocomplete e aviso de status. Sem checkbox LGPD.

Restritos: cadastro/publicação de notícias, artigos e TCCs; gerenciamento de membros e colaboradores. Há seleção de imagem e PDF, autoria, dados editoriais e estrutura hierárquica. Não há checkout, pagamento, assinatura ou formulário público de contato implementado. Links mailto e Instagram são os canais existentes.

## 7 Acessibilidade corrigida

- Menus deixam de depender de hover ou clique móvel; Tab, Shift+Tab, Enter, Espaço e Esc foram exercitados nos controles relevantes.
- aria-expanded acompanha o estado real, aria-controls referencia menu/submenu e o foco retorna ao controle quando Esc fecha a navegação.
- Link para pular conteúdo, main focável e h1 nas páginas que não tinham título principal; corrigidos saltos imediatos nos subtítulos institucionais.
- Cards de notícias são links nativos, e a paginação mantém foco ao reconstruir os indicadores. O antigo tablist sem abas foi retirado. Não há autoplay no carrossel/paginação.
- A faixa clara com texto branco tinha contraste aproximado de 1,41:1; agora texto verde escuro fornece aproximadamente 9,41:1. O verde mais claro do gradiente foi escurecido mantendo a identidade visual.
- Foco visível comum, botão hambúrguer com fundo claro, alvos de paginação de pelo menos 24px e contatos que podem quebrar linha.
- Redução de movimento respeitada em transições e animações.
- Editor de notícias permite descrição alternativa e indicação explícita de imagem decorativa; imagens legadas sem descrição continuam exigindo revisão editorial. Não se usa nome de arquivo como alt.
- Tabelas mantêm table/thead/th com scope=col, título opcional como caption e região rolável por teclado. Campos do editor têm nomes acessíveis.
- PDFs possuem ação e título no nome acessível. Downloads indisponíveis ficam ocultos e esquemas executáveis não são aceitos.
- Imagens inexistentes em Ensino/LIGATS foram retiradas; referências a logo.png inexistente passaram a uma marca local existente.

O axe não resolve automaticamente contraste sobre todos os gradientes, significado de imagens ou leitura assistiva. Nenhuma ausência de achado automatizado foi tratada como certificação WCAG. Não há áudio/vídeo incorporado no código auditado. Não foi criado áudio artificial.

## 8 Segurança e Supabase

**Problemas confirmados e corrigidos:** redirect arbitrário após login; módulos administrativos iniciados independentemente da conclusão da checagem de autorização; confirmação de logout sem examinar erro do SDK; abertura programática de PDF sem noopener e sem restringir protocolo.

A chave encontrada é sb_publishable, própria para frontend. As ocorrências de password são campos/variáveis do login; service_role aparece apenas em comentário preventivo. As buscas no código versionado atual não identificaram senha fixa, chave privada, service_role real ou token privado embutido. Não foi feita auditoria de todos os commits históricos. Caso um segredo histórico seja identificado, ele exige revogação/rotação, não apenas retirada do arquivo.

O painel continua dependendo de Supabase Auth + RPC is_admin. Ocultar HTML e validar sessão em JavaScript não substitui controle no servidor. Os módulos dependem agora da checagem bem-sucedida; a proteção real de dados ainda precisa ser confirmada em RLS.

A única migração disponível é supabase/migrations/20261012033000_create_colaboradores.sql. Ela habilita RLS, permite SELECT público de colaboradores e gerência por authenticated com is_admin em USING e WITH CHECK. O INSERT de Storage exige bucket site-images, pasta colaboradores e is_admin. Não foi alterada.

**Sem comprovação no repositório:** definição de is_admin, tabela de administradores, políticas de membros e conteudos, regras SELECT/INSERT/UPDATE/DELETE de Storage em membros/noticias/artigos/tcc e bucket de documentos site-pdfs, estado público dos buckets e proteção de contas comuns. Um bucket público pode servir objetos por URL mesmo sem uma política de SELECT para listagem; é necessário conferir quais arquivos pertencem a esse bucket. Não houve tentativa de escrita ou exclusão no serviço real.

A saída do Supabase encerra sessões/refresh tokens conforme seu funcionamento; JWT de acesso já emitido pode continuar válido até expirar. Não foi prometida invalidação instantânea de todo token.

## 9 Imagens e fotografias

| Arquivos ou grupo | Classificação e ação |
| --- | --- |
| Logotipo LIGATS.png, logo-do-header.png, ligato.png, geesfar.webp | Identificação visual institucional aparente; autoria, versão aprovada e autorização não comprovadas no repositório. Marcas preservadas sem alteração. |
| ufrj.png e faetec.png | Marcas institucionais no rodapé. Há contexto universitário e fonte oficial sobre cooperação UFRJ/FAETEC; isso não comprova autorização específica nem endosso a este site. Confirmar contexto/atribuição, especialmente FAETEC. |
| diretoria-ensino.png, diretoria-pesquisa.png e diretoria-extensao.png | Materiais com identidade da LIGATS, usados na navegação das diretorias. Produção pela equipe não comprovada. |
| assets/data/icons/*.png | Ícones locais sem arquivo de licença/créditos de origem; não se presumiu Font Awesome nem outra licença pelo nome. |
| membro-placeholder.png | Recurso visual auxiliar; sem licença documentada. |
| img1.jpg | Foto de material gráfico e uma mão; usada como teste na home original. Sem identificação facial constatada nessa miniatura. Referências da home retiradas. |
| im2.jpg e im3.jpg | Quadros de anti-hipertensivos e cálculo de gotejamento, sem licença documentada; não são fotografias dos eventos alegados. Substituídos nas páginas Pesquisa/Extensão por materiais institucionais existentes. |
| evangelion.jpg | Capa de anime usada como teste; sem licença documentada. Referências nas notícias retiradas. |
| Storage membros/colaboradores/noticias | Arquivos e pessoas não puderam ser inventariados com o backend inacessível nesta auditoria. Nenhuma foto real foi removida. |

Para os recursos sem documentação de autoria/licença acima: **[ORIGEM/LICENÇA NÃO VERIFICADA]**. Não se declarou infração a partir dessa ausência.

**[CONFIRMAR AUTORIZAÇÃO DE USO DE IMAGEM DOS MEMBROS]** e colaboradores. Confirmar também prazo de exibição e necessidade da estrutura de supervisão.

**Lista de notícias com pessoas identificáveis:** não foi possível obter a lista real. O JSON local continha somente dez exemplos de anime, não fotografias de eventos. Os títulos/URLs reais dependem de consulta ao banco após restabelecer conexão. Para cada notícia com fotografia de pessoa identificável: **[CONFIRMAR DIREITO/AUTORIZAÇÃO DE PUBLICAÇÃO]**. Este inventário permanece incompleto e não foi substituído por nomes inventados.

Os arquivos de teste sem referência permanecem fisicamente na pasta pública; a limpeza definitiva desses binários deve ser decidida pelo responsável. Não foram apagados arquivos de imagem do usuário.

## 10 Documentos acadêmicos

**Licença de publicação garantida pelo responsável, conforme confirmação nesta conversa. Nenhum documento listado abaixo permanece como pendência de autorização.** Não houve mudança no conteúdo interno dos PDFs.

| Arquivo em assets/data/files-pdf | Evidência complementar no arquivo |
| --- | --- |
| ARTIGOS/2024/alocacao-recursos-saude-macae-2014-2017-2024.pdf | Declaração Creative Commons BY. |
| ARTIGOS/2024/percepcoes-servicos-saude-publica-macae-rj-2024.pdf | Declaração Creative Commons Attribution. |
| ARTIGOS/2024/percepcoes-usuarios-acesso-qualidade-sus-brasil-2024.pdf | Declaração CC BY 4.0. |
| ARTIGOS/2025/financiamento-saude-publica-brasil-fns-2019-2022-2025.pdf | Declaração CC BY. |
| ARTIGOS/2025/toxoplasmose-congenita-brasil-diretrizes-medicamentos-2025.pdf | Confirmação do responsável. |
| TCC/tcc-aceitabilidade-vacina-hiv-rj.pdf | Confirmação do responsável. |
| TCC/tcc-acesso-qualidade-servicos-sus-rj.pdf | Confirmação do responsável; artigo incorporado tem licença própria, sem extrapolá-la ao TCC. |
| TCC/tcc-acesso-qualidade-sus-regiao-lagos-rj.pdf | Confirmação do responsável; artigo incorporado tem indicação de CC BY. |
| TCC/tcc-avaliacao-acesso-qualidade-sus-norte-fluminense-rj.pdf | Confirmação do responsável. |
| TCC/tcc-financiamento-saude-brasil-2019-2022.pdf | Confirmação do responsável. |
| TCC/tcc-financiamento-saude-rj-2015-2018.pdf | Confirmação do responsável. |

Acessibilidade interna, dados pessoais e metadados bibliográficos são temas separados da licença. Os campos ano de dois TCCs contêm intervalos do período estudado (2019–2022 e 2015–2018); não foram automaticamente convertidos em ano de defesa. Confirmar o significado editorial. Títulos traduzidos de artigos nos cards não foram reescritos sem decisão editorial.

## 11 Conteúdo provisório encontrado

Retiradas da home as chamadas sem evidência factual: Pesquisa da Liga ganha destaque nacional; Projeto extensionista amplia acesso a evidencias; Evento cientifico reune pesquisadores; Parcerias fortalecem a avaliacao em saude; Formacao continua para novos membros; Publicacoes recentes da Liga ATS.

Retirada a manchete Manchete da notícia principal em destaque, incluindo sua variante sem acentos em noticias.html, e a capa Evangelion. Na ausência de notícias carregadas há mensagem explícita de indisponibilidade.

Retirados do fallback noticias.json: Naruto: Vontade do Fogo e Formação do Herói; Dragon Ball: Escalonamento de Poder e Narrativa de Combate; Bleach: Identidade, Dever e Conflito Espiritual; Puella Magi Madoka Magica: Subversão do Gênero e Tragédia; Berserk: Violência, Destino e Vontade Individual; Neon Genesis Evangelion: Psicologia, Símbolo e Colapso do Eu; Serial Experiments Lain: Identidade na Era das Redes; One Piece: Liberdade, Amizade e Construção de Mundo; Attack on Titan: Política, Medo e Ciclos de Violência; Fullmetal Alchemist: Ciência, Ética e Responsabilidade. Todos tinham tipo artigo, referências a imagens de anime e PDF de controle PID ausente; o filtro atual de notícias já os excluía, mas o arquivo permanecia público.

Mantidos para decisão, sem substituição por dados inventados:

- assets/data/json/membros.json e assets/data/membros/json/membros.json: seis nomes acompanhados de imagens placeholder; não são usados pelo carregador atual de membros. O segundo contém caminho de imagem inexistente. Não se presumiu que os nomes fossem falsos.
- Coordenação, Marketing e Editais: páginas com título e sem conteúdo institucional detalhado. Cursos/Protocolos e Produções Científicas: estado de seção ainda indisponível em lugar de Em breve.
- README.md: texto desatualizado afirma que autenticação/banco não foram implementados e prevê migração React. Não rege o comportamento real atual; atualizar com o responsável.
- Marcadores institucionais exigidos nas novas páginas legais são pendências declaradas, não dados fictícios.

## 12 Informações institucionais a confirmar

**[VALIDAÇÃO INSTITUCIONAL NECESSÁRIA]** para identificação jurídica do controlador, distribuição de responsabilidades, base legal dos tratamentos, prazos de retenção, fornecedores/região/transferências e atribuição de direitos do rodapé.

**[DEFINIR CONTATO PARA ASSUNTOS DE PRIVACIDADE]**. Foram preservados ligats@macae.ufrj.br, geesfarnats@macae.ufrj.br, @ligats_ufrj e Cidade Universitária Macaé – UFRJ; não se nomeou encarregado formal.

O texto © Todos os direitos reservados — Pedro Lucas Cosmo Vieira foi preservado conforme solicitado. Proposta para decisão: separar crédito de desenvolvimento da titularidade dos conteúdos e marcas, sem atribuir automaticamente todo conteúdo ao desenvolvedor ou a uma única instituição.

A página da PR2/UFRJ corrobora o GEESFAR/NATS, o contato geesfarnats e a atuação em Macaé. Ela também contém a descrição de único NATS do interior do RJ; a atualidade dessa exclusividade e a data exata do credenciamento de 2023 precisam de confirmação antes de serem tratadas como fatos atuais definitivos. Referências a atividades anuais desde 2025 e a história de formação da fundadora foram preservadas, sem documentos comprobatórios adicionais no repositório. A notícia oficial UFRJ/FAETEC corrobora parceria entre essas instituições, sem provar vínculo específico da FAETEC com a LIGATS.

## 13 Alterações não realizadas

- Nenhum deploy, commit, alteração de infraestrutura, banco, RLS, bucket, conta, senha ou segredo.
- Nenhuma remoção de nome, fotografia real, marca institucional ou conteúdo interno de PDF.
- Nenhuma política comercial, cobrança, reembolso, sistema de consentimento ou analytics adicionados.
- Nenhuma atualização de versão ou nova dependência de aplicação.
- Nenhuma definição de controlador, encarregado, CNPJ, prazos ou base legal inventada.
- Nenhuma confirmação de INSERT/DELETE por usuário comum no Supabase: não se fizeram escritas para testar permissões reais.
- Histórico Git completo, leitores de tela e navegação por zoom nativo do navegador não foram certificados.

## 14 Testes realizados

- HTTP 200 da home e das 25 páginas HTML existentes no site publicado; header/footer e configuração pública do Supabase comparados com o código inicial. A única diferença de teses.html era o BOM inicial, sem diferença funcional.
- Chrome headless real, servido localmente: 22 páginas públicas, incluindo as três novas; axe-core com tags WCAG 2 A/AA, 2.1 AA e 2.2 AA. Na verificação final, zero violações automatizadas detectadas no estado estável. Contraste sobre gradientes teve itens inconclusivos, não contados como aprovação manual completa.
- Reflow das 22 páginas públicas em 768, 390 e 320 pixels: sem overflow horizontal da página e com um h1. A última revisão das duas páginas de seção indisponível alterou apenas texto.
- Painel e cinco editores com Supabase simulado, em desktop, tablet 768px e mobile 390px: conteúdo revelado após autorização, sem overflow observado. Sem INSERT/UPDATE/DELETE no serviço real.
- Teclado: primeiro Tab alcança Pular para o conteúdo; Enter leva ao main; submenu por Enter; Tab entra no primeiro link; Esc fecha e devolve foco; hambúrguer por Espaço; Esc fecha menu móvel; Shift+Tab retorna ao logo.
- Paginação e notícia detalhada com nove registros simulados: links nativos, manutenção de foco, título, capa/alt, legenda, citação e tabela com scope/caption; sem erro de JavaScript nessa execução. Texto contendo marcação permaneceu texto, sem execução.
- Editor de notícia: controles de descrição de capa e imagem presentes após autorização simulada. A renderização de notícia foi testada com conteúdo isolado; a base real ficou indisponível.
- Ampliação CSS de 200% em home, GEESFAR, artigos, notícias, login e privacidade: sem overflow da página. Complementada por reflow até 320px. Não equivale à certificação de todos os navegadores em zoom nativo.
- Imagens da home forçadas a carregar: nenhuma imagem quebrada. Caminhos estáticos ativos e PDFs locais conferidos; caminho inexistente remanescente apenas no JSON legado de membros não utilizado.
- Instagram respondeu 200; links mailto conferidos por destino, sem enviar mensagem.
- Busca de segredos/trackers/cookies/formulários/mídia em fontes; sintaxe de todos os JavaScripts alterados aprovada por node --check; git diff --check aprovado.
- node --test tests/frontend-security.test.mjs: 4/4 aprovados. Abrangem bloqueio sem sessão, usuário comum, falha da RPC, liberação de administrador, logout com erro e rejeição de destinos externos/executáveis.
- Auth e RLS reais, sessão persistida autenticada e logout real não validados: Supabase configurado retornou ENOTFOUND na tentativa de conexão. O console apresenta falhas de rede correspondentes. Sem credenciais reais usadas.

## 15 Riscos restantes e próximos passos

| Nível | Evidência e ação necessária |
| --- | --- |
| Moderado | Conexão ao Supabase indisponível no ambiente auditado: restabelecer/verificar URL e projeto, então testar leitura, login, logout e editor reais antes de publicar as alterações. Não trocar o endpoint por suposição. |
| Moderado | Políticas de membros/conteudos e Storage não estão versionadas; definição de is_admin e tabela administrativa ausentes: conferir políticas efetivas, grants, RLS e buckets no ambiente autorizado. Não há exploração confirmada. |
| Moderado | Controlador, contato específico, base legal, retenção e fornecedores não definidos no projeto: concluir validação institucional das páginas legais. |
| Moderado | Autorizações de fotos e marcas não documentadas; inventário de fotografias de notícias bloqueado pela conexão: concluir inventário e autorizações sem remover automaticamente as fotos reais. |
| Moderado | Assets de teste e JSONs legados ainda podem ser acessados diretamente por URL, apesar de não aparecerem na navegação atual. Decidir retirada do pacote público e preservação fora dele. |
| Moderado | Descrições antigas de imagens, contraste em todos os gradientes, leitura assistiva e acessibilidade dos PDFs precisam de revisão humana. Não há alegação de conformidade integral. |
| Baixo | CDN Supabase utiliza alias @2 sem fixação exata/SRI; avaliar versão fixa ou distribuição local em tarefa específica, preservando compatibilidade. Nenhuma falha de cadeia de fornecimento foi observada. |
| Baixo | Crédito de copyright, páginas sem conteúdo, README antigo e anos de TCCs precisam de revisão editorial/institucional. Não foi constatada falsidade por ausência de documentação. |

Nenhuma pendência de licença de artigos, TCCs ou trabalhos acadêmicos permanece após a confirmação do responsável. Não há base concreta nesta auditoria para classificar um vazamento ou exploração como ocorrido.

Os controles técnicos identificados nesta auditoria foram implementados ou documentados. Permanecem os itens dependentes de validação institucional/jurídica e de acesso operacional ao Supabase acima. O site publicado não foi alterado nesta tarefa.

## Referências utilizadas

- [LGPD em fonte oficial](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm): direitos, responsabilidades e limites do tratamento; sem conclusão jurídica automática.
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/): referência dos testes e correções de acessibilidade.
- [Supabase inicialização](https://supabase.com/docs/reference/javascript/initializing), [saída](https://supabase.com/docs/reference/javascript/auth-signout) e [controle de Storage](https://supabase.com/docs/guides/storage/security/access-control): persistência de sessão, limites do logout e controle no servidor.
- [PR2 UFRJ Macaé](https://dev.pr2.ufrj.br/lista-laboratorios/macae): referência institucional complementar do GEESFAR/NATS.
- [Cooperação UFRJ e FAETEC](https://portal.macae.ufrj.br/pt_br/ufrj-e-faetec-estabelecem-parceria-estrategica/): contexto entre as instituições, sem presumir endosso específico ao site.
