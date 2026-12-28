// Extrait 1
// Prédiction : [3, 1, 2, 4]. a et b désignent le même tableau,
// donc push modifie aussi le tableau accessible par a.
const a = [3, 1, 2];
const b = a;
b.push(4);
console.log(a);

// Extrait 2
// Prédiction : [3, 1, 2] [1, 2, 3]. toSorted renvoie un nouveau tableau
// trié et ne modifie pas c.
const c = [3, 1, 2];
const d = c.toSorted();
console.log(c,d )

// Extrait 3
// Prédiction : [1, 2, 3] [1, 2, 3] true. sort trie le tableau en place
// et renvoie ce même tableau : e a donc été modifié et e === f.
const e = [3, 1, 2];
const f = e.sort();
console.log(e, f, e === f);

// Extrait 4
// Prédiction : 4. push modifie g et renvoie la nouvelle longueur,
// pas le tableau. g a été modifié.
const g = [1, 2, 3];
const h = g.push(4);
console.log(h);

// Extrait 5
// Prédiction : [10, 100, 9]. Le tri par défaut compare les éléments
// comme des chaînes de caractères. i n'est pas modifié par toSorted.
const i = [10, 9, 100];
console.log(i.toSorted());

// Extrait 6
// Prédiction : [undefined, undefined, undefined]. Avec les accolades,
// la fonction fléchée ne renvoie rien sans return. Le tableau source
// n'est pas modifié par map.
console.log([1, 2, 3].map((n) => {n * 2 }));
