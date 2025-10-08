// les selecteurs des éléments HTML
const btnCandidat = document.getElementById('btnCandidat');
const btnRecruteur = document.getElementById('btnRecruteur');


const optionsCandidat = document.getElementById('optionsCandidat');
const optionsRecruteur = document.getElementById('optionsRecruteur');


const formInscriptionC = document.getElementById('formInscriptionC');
const formConnexionC = document.getElementById('formConnexionC');


const formInscriptionR = document.getElementById('formInscriptionR');
const formConnexionR = document.getElementById('formConnexionR');


const btnPublierConnexion = document.getElementById('btnPublierConnexion');
const formPublier = document.getElementById('formPublier');

const btnPublier = document.getElementById('btnPublier');
const optionsPublier = document.getElementById('optionsPublier');



// Fonction pour cacher toutes les sections
function closeAll() {
  [optionsCandidat, optionsRecruteur,
   formInscriptionC, formConnexionC,
   formInscriptionR, formConnexionR].forEach(el => el.classList.add('hidden'));
}



// Événement sur Candidat
btnCandidat.addEventListener('click', () => {
  closeAll();
  optionsCandidat.classList.toggle('hidden');
});

// Événement sur Recruteur
btnRecruteur.addEventListener('click', () => {
  closeAll();
  optionsRecruteur.classList.toggle('hidden');
});

// Sous-boutons Candidat
document.getElementById('btnInscriptionC').addEventListener('click', () => {
  closeAll(); formInscriptionC.classList.remove('hidden');
});
document.getElementById('btnConnexionC').addEventListener('click', () => {
  closeAll(); formConnexionC.classList.remove('hidden');
});

// Sous-boutons Recruteur
document.getElementById('btnInscriptionR').addEventListener('click', () => {
  closeAll(); formInscriptionR.classList.remove('hidden');
});
document.getElementById('btnConnexionR').addEventListener('click', () => {
  closeAll(); formConnexionR.classList.remove('hidden');
});


//Evénement sur le bouton publier une offre
btnPublier.addEventListener('click', () => {

    optionsPublier.classList.toggle('hidden');
});


// Clic en dehors pour tout fermer
document.addEventListener('click', (e) => {
  if (!e.target.closest('#btnCandidat, #btnRecruteur, .sous-bouton, .box')) {
    closeAll();
  }
});






