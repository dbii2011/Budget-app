const form = document.getElementById('budgetForm');
const listeDiv = document.getElementById('liste');
const totalSpan = document.getElementById('total');

// FONCTION PRINCIPALE : Charger et Calculer
async function charger(filtre = 'tous') {
    const res = await fetch('/depenses');
    let data = await res.json();

    // 1. Calcul du solde global (toujours sur TOUTES les données)
    const soldeGlobal = data.reduce((acc, d) => {
        return d.type === 'depense' ? acc - d.montant : acc + d.montant;
    }, 0);
    totalSpan.innerText = soldeGlobal;
    totalSpan.style.color = soldeGlobal >= 0 ? "green" : "red";

    // 2. Application du filtre pour l'affichage uniquement
    if (filtre !== 'tous') {
        data = data.filter(d => d.type === filtre);
    }

    // 3. Affichage HTML
    listeDiv.innerHTML = data.map(d => `
        <div style="margin: 10px; border-bottom: 1px solid #ccc;">
            <b>${d.titre}</b> : 
            <span style="color: ${d.type === 'depense' ? 'red' : 'green'}">
                ${d.type === 'depense' ? '-' : '+'}${d.montant}€
            </span>
            <button onclick="supprimer(${d.id})">Supprimer</button>
        </div>
    `).join('');
}

// AJOUTER
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const nouvelle = {
        id: Date.now(),
        titre: document.getElementById('titre').value,
        montant: Math.abs(parseFloat(document.getElementById('montant').value)),
        type: document.getElementById('type').value
    };

    await fetch('/depenses', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(nouvelle)
    });

    form.reset();
    charger();
});

// SUPPRIMER
async function supprimer(id) {
    await fetch(`/depenses/${id}`, { method: 'DELETE' });
    charger();
}

// Initialisation
charger();