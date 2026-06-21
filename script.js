/* ===========================================
   Colonie Diocésaine de Vacances — Diocèse de Ouesso
   Logique du site (compte à rebours, formulaire, liste)
   =========================================== */

// ===== CONFIGURATION =====
// Pour changer la date limite ou le montant, modifiez les deux lignes ci-dessous.
const DATE_LIMITE = new Date("2026-07-05T23:59:59");
const MONTANT = 10000;

let inscriptions = [];
let compteur = 0;

// ===== COMPTE A REBOURS =====
function majCompteARebours(){
  const maintenant = new Date();
  const diff = DATE_LIMITE - maintenant;

  if(diff <= 0){
    document.getElementById('countdown').style.display = 'none';
    document.getElementById('closedBanner').style.display = 'inline-block';
    desactiverFormulaire();
    return;
  }

  const jours = Math.floor(diff / (1000*60*60*24));
  const heures = Math.floor((diff % (1000*60*60*24)) / (1000*60*60));
  const minutes = Math.floor((diff % (1000*60*60)) / (1000*60));
  const secondes = Math.floor((diff % (1000*60)) / 1000);

  document.getElementById('cd-jours').textContent = String(jours).padStart(2,'0');
  document.getElementById('cd-heures').textContent = String(heures).padStart(2,'0');
  document.getElementById('cd-minutes').textContent = String(minutes).padStart(2,'0');
  document.getElementById('cd-secondes').textContent = String(secondes).padStart(2,'0');
}

function desactiverFormulaire(){
  document.getElementById('inscriptionForm').style.display = 'none';
  document.getElementById('formDisabledMsg').style.display = 'block';
}

setInterval(majCompteARebours, 1000);
majCompteARebours();

// ===== CALCUL AGE =====
const dateNaissanceInput = document.getElementById('dateNaissance');
const ageCalculeInput = document.getElementById('ageCalcule');

function calculerAge(dateStr){
  const naissance = new Date(dateStr);
  if(isNaN(naissance.getTime())) return null;
  const aujourd = new Date();
  let age = aujourd.getFullYear() - naissance.getFullYear();
  const moisDiff = aujourd.getMonth() - naissance.getMonth();
  if(moisDiff < 0 || (moisDiff === 0 && aujourd.getDate() < naissance.getDate())){
    age--;
  }
  return age;
}

dateNaissanceInput.addEventListener('change', function(){
  const age = calculerAge(this.value);
  if(age === null){
    ageCalculeInput.value = '';
    return;
  }
  ageCalculeInput.value = age + ' ans';
  const errSpan = document.getElementById('err-dateNaissance');
  if(age < 6 || age > 16){
    this.classList.add('invalid');
    errSpan.textContent = "L'enfant doit avoir entre 6 et 16 ans (âge actuel : " + age + " ans).";
  } else {
    this.classList.remove('invalid');
    errSpan.textContent = '';
  }
});

// ===== VALIDATION & SOUMISSION =====
const form = document.getElementById('inscriptionForm');

function setError(id, message){
  const input = document.getElementById(id);
  const err = document.getElementById('err-' + id);
  if(message){
    input.classList.add('invalid');
    if(err) err.textContent = message;
    return false;
  } else {
    input.classList.remove('invalid');
    if(err) err.textContent = '';
    return true;
  }
}

function validerTelephone(numero){
  const nettoye = numero.replace(/[\s.\-]/g,'');
  return /^[0-9+]{6,15}$/.test(nettoye);
}

form.addEventListener('submit', function(e){
  e.preventDefault();

  if(new Date() > DATE_LIMITE){
    desactiverFormulaire();
    return;
  }

  let valide = true;

  const enfantNom = document.getElementById('enfantNom').value.trim();
  valide = setError('enfantNom', enfantNom ? '' : "Veuillez indiquer le nom de l'enfant.") && valide;

  const enfantPrenom = document.getElementById('enfantPrenom').value.trim();
  valide = setError('enfantPrenom', enfantPrenom ? '' : "Veuillez indiquer le prénom de l'enfant.") && valide;

  const dateNaissance = dateNaissanceInput.value;
  let age = null;
  if(!dateNaissance){
    valide = setError('dateNaissance', 'Veuillez indiquer la date de naissance.') && valide;
  } else {
    age = calculerAge(dateNaissance);
    if(age < 6 || age > 16){
      valide = setError('dateNaissance', "L'enfant doit avoir entre 6 et 16 ans.") && valide;
    } else {
      setError('dateNaissance','');
    }
  }

  const parentNom = document.getElementById('parentNom').value.trim();
  valide = setError('parentNom', parentNom ? '' : 'Veuillez indiquer le nom du parent ou tuteur.') && valide;

  const parentTel = document.getElementById('parentTel').value.trim();
  if(!parentTel){
    valide = setError('parentTel', 'Veuillez indiquer un numéro de téléphone.') && valide;
  } else if(!validerTelephone(parentTel)){
    valide = setError('parentTel', 'Numéro de téléphone invalide.') && valide;
  } else {
    setError('parentTel','');
  }

  const paroisse = document.getElementById('paroisse').value.trim();
  valide = setError('paroisse', paroisse ? '' : "Veuillez indiquer la paroisse d'origine.") && valide;

  const urgenceNom = document.getElementById('urgenceNom').value.trim();
  valide = setError('urgenceNom', urgenceNom ? '' : "Veuillez indiquer un contact d'urgence.") && valide;

  const urgenceTel = document.getElementById('urgenceTel').value.trim();
  if(!urgenceTel){
    valide = setError('urgenceTel', "Veuillez indiquer un numéro d'urgence.") && valide;
  } else if(!validerTelephone(urgenceTel)){
    valide = setError('urgenceTel', 'Numéro de téléphone invalide.') && valide;
  } else {
    setError('urgenceTel','');
  }

  const medical = document.getElementById('medical').value.trim();

  if(!valide){
    const premierChamp = document.querySelector('.invalid');
    if(premierChamp) premierChamp.scrollIntoView({behavior:'smooth', block:'center'});
    return;
  }

  compteur++;
  const inscription = {
    id: compteur,
    enfant: enfantPrenom + ' ' + enfantNom,
    age: age,
    parent: parentNom,
    telephone: parentTel,
    paroisse: paroisse,
    medical: medical || 'Aucune',
    urgenceNom: urgenceNom,
    urgenceTel: urgenceTel,
    date: new Date().toLocaleString('fr-FR'),
    statut: 'En attente de paiement'
  };
  inscriptions.push(inscription);

  afficherListe();

  document.getElementById('successDetail').textContent =
    enfantPrenom + ' ' + enfantNom + " a été inscrit(e) à la colonie. Droit de participation à régler : 10 000 FCFA auprès de votre paroisse (" + paroisse + ').';
  document.getElementById('successMsg').style.display = 'block';
  document.getElementById('successMsg').scrollIntoView({behavior:'smooth', block:'center'});

  form.reset();
  ageCalculeInput.value = '';
  document.querySelectorAll('.invalid').forEach(el => el.classList.remove('invalid'));

  setTimeout(() => {
    document.getElementById('successMsg').style.display = 'none';
  }, 8000);
});

// ===== AFFICHAGE LISTE =====
function afficherListe(){
  const tbody = document.getElementById('inscritsBody');
  document.getElementById('totalInscrits').textContent = inscriptions.length;

  if(inscriptions.length === 0){
    tbody.innerHTML = '<tr class="empty-row"><td colspan="10">Aucune inscription enregistrée pour le moment.</td></tr>';
    return;
  }

  tbody.innerHTML = inscriptions.map(insc => `
    <tr data-id="${insc.id}">
      <td>${insc.id}</td>
      <td>${insc.enfant}</td>
      <td>${insc.age} ans</td>
      <td>${insc.parent}</td>
      <td>${insc.telephone}</td>
      <td>${insc.paroisse}</td>
      <td>${insc.urgenceNom} (${insc.urgenceTel})</td>
      <td>${insc.date}</td>
      <td>${insc.statut}</td>
      <td><button class="del-btn" onclick="supprimerInscription(${insc.id})">Supprimer</button></td>
    </tr>
  `).join('');
}

function supprimerInscription(id){
  inscriptions = inscriptions.filter(i => i.id !== id);
  afficherListe();
}

// ===== EXPORT CSV =====
document.getElementById('exportCsvBtn').addEventListener('click', function(){
  if(inscriptions.length === 0){
    alert('Aucune inscription à exporter.');
    return;
  }
  const entetes = ['#','Enfant','Âge','Parent/Tuteur','Téléphone','Paroisse','Informations médicales','Contact urgence','Téléphone urgence','Date inscription','Statut','Montant (FCFA)'];
  const lignes = inscriptions.map(i => [
    i.id, i.enfant, i.age, i.parent, i.telephone, i.paroisse, i.medical, i.urgenceNom, i.urgenceTel, i.date, i.statut, MONTANT
  ]);

  let csv = '\uFEFF' + entetes.join(';') + '\n';
  lignes.forEach(l => {
    csv += l.map(v => '"' + String(v).replace(/"/g,'""') + '"').join(';') + '\n';
  });

  const blob = new Blob([csv], {type:'text/csv;charset=utf-8;'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'inscriptions_colonie_ouesso_' + new Date().toISOString().slice(0,10) + '.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
});

document.getElementById('printBtn').addEventListener('click', function(){
  window.print();
});

afficherListe();
