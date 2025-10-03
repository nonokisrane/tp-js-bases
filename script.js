const nom = "Noam";
//nom = "Nicolas";
let age = 18;

console.log(nom);
console.log(age);

// Test de la variable age
if (age < 13) {
	console.log('Accès interdit aux moins de 13 ans');
} else if (age < 18) {
    console.log('Vous pouvez accéder à la section ado.');
} else {
	console.log('Bienvenue dans l\'espace adulte');
}

// Affichage de la table de multiplication de 7
for (let i = 1; i <= 10; i++) {
	console.log(`7 x ${i} = ${7 * i}`);
}

// Fonction fléchée saluer
const saluer = (prenom) => `Bonjour, ${prenom} ! Comment vas-tu ?`;
console.log(saluer('Noam'));
