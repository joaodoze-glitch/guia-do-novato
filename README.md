# Guia do Novato · Pupu's Panc Party

App offline (PWA) para a equipe do salão: checklist com "Como fazer", regras, ciclo de serviço, estudo do cardápio, drinks, alergias, história, PANCs, guia e detalhes.

- Funciona sem internet depois da primeira abertura.
- Cada celular guarda o próprio checklist, notas e progresso de estudo.
- O dono edita tudo pelo próprio app (Gerenciar, no rodapé). A equipe recebe as mudanças quando abre o app com internet.

## Configurar o Firebase (uma vez)
1. Crie um projeto em console.firebase.google.com (ex.: guia-do-novato).
2. Firestore Database > Criar banco (modo produção).
3. Authentication > Começar > E-mail/senha > ativar. Em Usuários, adicione o seu e-mail e uma senha.
4. Firestore > Regras: cole as regras abaixo, trocando o e-mail, e publique.
5. Configurações do projeto > Seus apps > Web (</>) > registre o app e copie apiKey e projectId para `config.js`.

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /guia/{doc} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.token.email == "SEU_EMAIL_AQUI";
    }
  }
}
```

## Atualizar o app (código ou fotos)
Troque a versão em `sw.js` (`VERSION`) e em `data.js` (`APP_VERSION`) e publique.
