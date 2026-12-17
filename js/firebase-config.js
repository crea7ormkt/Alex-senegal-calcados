/* =========================================================
   ALEX SENEGAL CALÇADOS — configuração do Firebase
   Projeto: alex-senegal-calcados
   Esses dados são públicos por natureza (não são senha);
   a proteção fica nas regras do Firestore (firestore.rules).
   ========================================================= */
window.ALEX_FIREBASE = {
  firebase: {
    apiKey: "AIzaSyDe0XhuI6biEBb35uwVs_OVtdldhBJNCVw",
    authDomain: "alex-senegal-calcados.firebaseapp.com",
    projectId: "alex-senegal-calcados",
    storageBucket: "alex-senegal-calcados.firebasestorage.app",
    messagingSenderId: "876381099368",
    appId: "1:876381099368:web:411c01b25388a7c91932dd"
  },
  // e-mail do usuário do lojista criado em Authentication > Usuários.
  // O painel pede só a senha; o e-mail fica aqui (tem que ser igual ao de firestore.rules).
  adminEmail: "alexsenegal@gmail.com"
};
