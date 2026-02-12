class Personne {
  constructor(prenom, nom) {
    this.prenom = prenom;
    this.nom = nom;
  }
  nomComplet() { return `${this.prenom} ${this.nom}`; }
}

const p1 = new Personne("Lina", "Durand");
const p2 = new Personne("Amar", "Kaci");
console.log(p1.nomComplet());
console.log(p2.nomComplet());

class Compteur {
  static nbInstances = 0;     
  #val = 0;                    
  constructor(initial = 0) {
    this.#val = initial;
    Compteur.nbInstances++;
  }
  inc() { this.#val++; }
  get valeur() { return this.#val; }       // getter
  set valeur(v) { if (Number.isInteger(v)) this.#val = v; }
}

const c1 = new Compteur(1);
const c2 = new Compteur();
c1.inc();
console.log(c1.valeur);         
console.log(Compteur.nbInstances); 
//Encapsulation minimale
class CompteBancaire {
  #solde = 0;
  constructor(soldeInitial = 0) {
    if (soldeInitial < 0) throw new Error("Solde initial invalide");
    this.#solde = soldeInitial;
  }
  crediter(montant) { if (montant > 0) this.#solde += montant; }
  debiter(montant) {
    if (montant <= 0) return;
    if (montant > this.#solde) throw new Error("Fonds insuffisants");
    this.#solde -= montant;
  }
  get solde() { return this.#solde; }
}

const cb = new CompteBancaire(100);
cb.debiter(30);
console.log(cb.solde); 
// Constructeur avec défauts
class Article {
  constructor({ titre = "(Sans titre)", prix = 0, stock = 0 } = {}) {
    if (prix < 0 || stock < 0) throw new Error("Valeurs invalides");
    this.titre = titre;
    this.prix = prix;
    this.stock = stock;
  }
  enStock() { return this.stock > 0; }
}

const a = new Article({ titre: "Stylo", prix: 1.2, stock: 10 });
const b = new Article();
console.log(a.enStock(), b.titre);
//Héritage simple
class Animal {
  constructor(nom) { this.nom = nom; }
  parler() { return `${this.nom} fait un bruit.`; }
}

class Chien extends Animal {
  parler() { return `${this.nom} aboie.`; } // override
}

class Chat extends Animal {
  parler() { return `${this.nom} miaule.`; }
}

const animaux = [new Chien("Rex"), new Chat("Mina")];
for (const a of animaux) console.log(a.parler());
//super et méthodes partagées
class Vehicule {
  constructor(marque) { this.marque = marque; }
  info() { return `Véhicule ${this.marque}`; }
}

class Voiture extends Vehicule {
  constructor(marque, portes = 4) {
    super(marque);
    this.portes = portes;
  }
  info() { return `${super.info()} avec ${this.portes} portes`; }
}

console.log(new Voiture("Renault", 5).info());
//Composition de classes
class Panier {
  constructor() { this.lignes = []; }
  ajouter(article, quantite = 1) {
    const exist = this.lignes.find(l => l.article === article);
    exist ? (exist.qte += quantite) : this.lignes.push({ article, qte: quantite });
  }
  total() { return this.lignes.reduce((s, l) => s + l.article.prix * l.qte, 0); }
}

const stylo = new Article({ titre: "Stylo", prix: 1.2, stock: 10 });
const panier = new Panier();
panier.ajouter(stylo, 3);
console.log(panier.total()); 
// petit programme
class CompteBancair {
  constructor(titulaire, soldeInitial = 0) {
    this.titulaire = titulaire;
    this.solde = soldeInitial;
  }

  deposer(montant) {
    if (montant <= 0) {
      console.log("Montant invalide");
      return;
    }
    this.solde += montant;
    console.log(`${montant}€ déposés`);
  }

  retirer(montant) {
    if (montant <= 0) {
      console.log("Montant invalide");
      return;
    }
    if (montant > this.solde) {
      console.log("Solde insuffisant");
      return;
    }
    this.solde -= montant;
    console.log(`${montant}€ retirés`);
  }

  afficherSolde() {
    console.log(`Solde de ${this.titulaire} : ${this.solde}€`);
  }
}


console.log("Devoir pratique: Construire un mini-système Bibliothèque");
class Livres {
  #disponible = true;
  constructor({ id, titre, auteur }) {
    this.id = id; this.titre = titre; this.auteur = auteur;
  }
  estDisponible() { return this.#disponible; }
  marquerEmprunte() { if (!this.#disponible) throw new Error("Déjà emprunté"); this.#disponible = false; }
  marquerRetour() { this.#disponible = true; }
}

class Membre {
  constructor({ id, nom }) { this.id = id; this.nom = nom; this.emprunts = []; }
  peutEmprunter() { return this.emprunts.filter(e => !e.dateRetour).length < 3; }
}

class Emprunt {
  constructor({ livres, membre, dateEmprunt = new Date(), dateRetour = null }) {
    this.livre = livre; this.membre = membre; this.dateEmprunt = dateEmprunt; this.dateRetour = dateRetour;
  }
  retourner() { this.dateRetour = new Date(); this.livre.marquerRetour(); }
}

class Bibliotheque {
  constructor() { this.livres = []; this.membres = []; this.historique = []; }
  ajouterLivre(livre) { this.livres.push(livre); }
  ajouterMembre(m) { this.membres.push(m); }
  trouverLivre(id) { return this.livres.find(l => l.id === id); }
  trouverMembre(id) { return this.membres.find(m => m.id === id); }
  emprunter(idLivre, idMembre) {
    const livre = this.trouverLivre(idLivre);
    const membre = this.trouverMembre(idMembre);
    if (!livre || !membre) throw new Error("Livre ou membre introuvable");
    if (!livre.estDisponible()) throw new Error("Livre indisponible");
    if (!membre.peutEmprunter()) throw new Error("Quota atteint");
    livre.marquerEmprunte();
    const emprunt = new Emprunt({ livre, membre });
    membre.emprunts.push(emprunt);
    this.historique.push(emprunt);
    return emprunt;
  }
  retourner(idLivre, idMembre) {
    const membre = this.trouverMembre(idMembre);
    const emprunt = membre?.emprunts.find(e => e.livre.id === idLivre && !e.dateRetour);
    if (!emprunt) throw new Error("Emprunt introuvable");
    emprunt.retourner();
    return emprunt;
  }
  livresDisponibles() { return this.livres.filter(l => l.estDisponible()); }
}

// Démo rapide
const bib = new Bibliotheque();
bib.ajouterLivre(new Livre({ id: 1, titre: "Clean Code", auteur: "R. Martin" }));
bib.ajouterLivre(new Livre({ id: 2, titre: "YDKJS", auteur: "K. Simpson" }));
bib.ajouterMembre(new Membre({ id: 1, nom: "Lina" }));

const emp = bib.emprunter(1, 1);
console.log("Emprunt:", emp.livre.titre, "par", emp.membre.nom);
console.log("Dispos:", bib.livresDisponibles().map(l => l.titre));
bib.retourner(1, 1);
console.log("Retourné. Dispos:", bib.livresDisponibles().map(l => l.titre));

//exercice pratique
class Articles {
  constructor(nom, prix) {
    this.nom = nom;
    this.prix = prix;
  }

  set prix(v) {
    if (v < 0) {
      console.log("Prix invalide");
      return;
    }
    this._prix = v;
  }

  get prix() {
    return this._prix;
  }
}

class Livres {
  constructor(id, titre, auteur) {
    this.id = id;
    this.titre = titre;
    this.auteur = auteur;
  }

  static fromJSON(json) {
    return new Livres(json.id, json.titre, json.auteur);
  }
}

class Paiement {
  effectuer(montant) {
    console.log("Paiement générique :", montant, "€");
  }
}

class PaiementCarte extends Paiement {
  effectuer(montant) {
    console.log("Paiement par carte :", montant, "€");
  }
}

class PaiementCash extends Paiement {
  effectuer(montant) {
    console.log("Paiement en espèces :", montant, "€");
  }
}

class Catalogue {
  constructor() {
    this.categories = {};
  }

  ajouterLivre(categorie, livre) {
    if (!this.categories[categorie]) {
      this.categories[categorie] = [];
    }
    this.categories[categorie].push(livre);
  }

  livresParCategorie(categorie) {
    return this.categories[categorie] || [];
  }
}

const styloe = new Article("Styloe", 2);
styloe.prix = -5;
styloe.prix = 3;
console.log(styloe.nom, ":", styloe.prix, "€");

const jsonLivre = { id: 1, titre: "Clean Code", auteur: "R. Martin" };
const livre1 = Livre.fromJSON(jsonLivre);
console.log("Livre créé :", livre1.titre, "de", livre1.auteur);

const paiements = [new Paiement(), new PaiementCarte(), new PaiementCash()];
paiements.forEach(p => p.effectuer(50));

const catalogue = new Catalogue();
catalogue.ajouterLivre("Programmation", livre1);
catalogue.ajouterLivre("Programmation", new Livre(2, "JS Facile", "Ali"));
catalogue.ajouterLivre("Design", new Livre(3, "Design Patterns", "Gamma"));

console.log("Livres en Programmation :", 
  catalogue.livresParCategorie("Programmation").map(l => l.titre)
);
console.log("Livres en Design :", 
  catalogue.livresParCategorie("Design").map(l => l.titre)
);
