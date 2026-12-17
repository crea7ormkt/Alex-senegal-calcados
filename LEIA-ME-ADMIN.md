# Alex Senegal Calçados: como colocar o site no ar

## 1. Publicar na Netlify
1. Descompacte o zip.
2. Na Netlify, vá em **Add new site > Deploy manually** (ou, num site existente, **Deploys**).
3. Arraste a pasta `Alex-Senegal-Calcados` inteira.

O `netlify.toml` já liga as proteções de segurança (HTTPS obrigatório, bloqueio de moldura, regras de onde o site pode carregar código).

Sem o passo 2 abaixo, o site já funciona para o cliente: ele vê a vitrine e faz o pedido pelo WhatsApp. Mas o catálogo fica vazio e o painel do lojista fica bloqueado até o Firebase ser ligado. Os tênis de exemplo da prévia nunca aparecem no site hospedado.

## 2. Ligar o painel do lojista (Firebase, gratuito)
1. Entre em https://console.firebase.google.com e crie um projeto (ex.: `alex-calcados`).
2. **Firestore Database > Criar banco de dados** (modo produção, região `southamerica-east1`).
3. **Firestore > Regras**: apague tudo, cole o conteúdo de `firestore.rules` e clique em **Publicar**.
4. **Authentication > Método de login**: ative **E-mail/senha**.
5. **Authentication > Usuários > Adicionar usuário**: crie o login do lojista com o e-mail `alexsenegal@gmail.com` (ou outro, veja abaixo) e uma senha forte.
6. **Authentication > Configurações > Ações do usuário**: desmarque **Ativar criação (inscrição)**, para ninguém conseguir criar conta.
7. **Configurações do projeto > Seus apps > Web (</>)**: registre o app e copie o objeto `firebaseConfig`.
8. Abra `js/firebase-config.js` e troque `firebase: null` pelo objeto copiado.
9. **Authentication > Configurações > Domínios autorizados**: adicione o endereço do site (ex.: `alexcalcados.netlify.app` e o domínio próprio).
10. Publique a pasta de novo na Netlify.

**Se o e-mail do lojista for outro:** troque nos dois lugares: `adminEmail` em `js/firebase-config.js` e a linha `request.auth.token.email == '...'` em `firestore.rules` (depois publique as regras de novo).

Os dados do `firebaseConfig` são públicos por natureza (não são senha). Quem protege o banco são as regras do passo 3.

## 3. Dados da loja já configurados
- WhatsApp: (11) 99100-7231
- Instagram: @alexsenegal_calcados
- Endereço: Shopping 25 Brás, Rua Barão de Ladário 420, Box BTC 17, 18 e 19
- Horário: seg a sex, 7h às 15h

## Estoque e pedidos
- Cada pedido chega no painel como **Novo**. O estoque ainda não mexe.
- Ao marcar **Pago** (ou Enviado/Entregue), os pares saem do estoque automaticamente, uma única vez.
- Ao marcar **Cancelado** (ou voltar para Novo), os pares voltam ao estoque automaticamente.
- Se faltar estoque na hora de marcar Pago, o painel avisa qual tênis e tamanho faltou.
- Em cada pedido há a lista **"Separar X pares"**: toque no quadradinho de cada item conforme for separando (fica salvo neste aparelho).

## Segurança
- A senha do lojista fica só no Firebase; não existe senha escrita no site.
- Depois de 5 senhas erradas, o painel faz esperar cada vez mais.
- O cliente só consegue criar pedidos; não lê pedidos de ninguém e não mexe em produto, preço nem estoque.
- O login do painel vale só enquanto o navegador estiver aberto e fecha sozinho depois de 30 min sem uso.
- **Depois de atualizar o site, cole de novo o `firestore.rules` no Firebase (Firestore > Regras > Publicar).** As regras mudaram nesta versão.
