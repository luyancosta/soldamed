# Ligar o login por código

O app já tem a tela. Falta o Supabase mandar o **código** no e-mail (hoje ele manda um link em inglês) e, depois,
um serviço de envio para alcançar qualquer pessoa.

## 1. Trocar o texto do e-mail (faz uma vez)
No painel do Supabase, projeto do app: **Authentication → Emails → Templates**. São dois modelos, e os dois precisam mudar:

| Modelo | Quando é usado | Assunto |
|---|---|---|
| Confirm sign up | primeira vez da pessoa | Seu código do Plantão + Fácil |
| Magic link or OTP | quem já tem conta | Seu código do Plantão + Fácil |

No corpo dos dois, apague o que está lá e cole o conteúdo de `codigo.html`. O pedaço `{{ .Token }}` é o código: não mexa nele.

## 2. Endereço do app
**Authentication → URL Configuration**: Site URL = `https://luyancosta.github.io/soldamed/` (mudar quando houver domínio próprio).

## 3. Testar
Nesta fase, o Supabase só entrega e-mail para quem é da equipe do projeto (o seu). No app: Conta e dados → Entrar ou criar conta.

## 4. Antes de abrir para todos: serviço de envio
Sem isto, só a equipe recebe o código. Precisa de um domínio próprio e de uma conta num serviço de envio
(Resend, Brevo e outros). Configurar em **Authentication → Emails → SMTP Settings**.
A senha do serviço fica só no painel do Supabase: nunca no código, no GitHub ou em conversa.
Depois, em **Authentication → Rate Limits**, aumentar o limite de e-mails por hora (começa em 30).

## 5. Tornar o login obrigatório
Só depois do passo 4 testado com um e-mail de fora da equipe: em `src/lib/acesso.ts`, trocar `EXIGIR_LOGIN = false` por `true` e publicar.
