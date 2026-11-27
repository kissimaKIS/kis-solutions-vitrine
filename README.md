# KIS Solutions — portail vitrine V1

Version locale statique, en français. Elle comprend l’accueil, la présentation de KIS et de KIS Solutions, le catalogue filtrable, une fiche consultable pour chacun des neuf produits, les captures d’écran réelles, ainsi qu’un formulaire de demande.

Le site ne dépend d’aucune bibliothèque distante et ne demande ni installation de paquets ni compilation.

## Lancer le site sur Windows

1. Ouvrir PowerShell dans le dossier `kis-solutions-v1`.
2. Lancer le serveur local :

   ```powershell
   py -m http.server 8000
   ```

   Si la commande `py` n’est pas disponible, utiliser `python -m http.server 8000`.

3. Ouvrir [http://localhost:8000](http://localhost:8000) dans un navigateur.
4. Arrêter le serveur avec `Ctrl+C` dans PowerShell.

Il est aussi possible d’ouvrir `index.html` directement, mais le serveur local donne le comportement le plus proche d’un site normal.

## Contenu

- Accueil, présentation de l’entreprise et de la marque logicielle.
- Catalogue filtrable par domaine et par recherche.
- Fiche pour KIS Pro, KIS Kalanso, KIS Cours, KIS Cartes scolaires, KIS Pointage, KIS Sport, KIS Élevage, KIS Bakanso et KIS Planner.
- 31 captures fournies, sélectionnées dans les dossiers du ZIP et optimisées pour un chargement plus léger.
- Formulaire préparant une demande. Sans coordonnées configurées, il télécharge un fichier texte sur l’appareil et indique clairement qu’aucun envoi n’a eu lieu.

La fiche KIS Pointage montre le suivi des présences et explique le processus réel : cartes physiques imprimées, puis lues par un téléphone Android ou un lecteur QR USB. La capture disponible qui affichait un QR de configuration sur un écran a été écartée. La fiche Pointage ne dispose donc que d’une capture secondaire utilisable dans cette archive; les huit autres produits en ont deux ou trois.

## Renseigner le contact

Les coordonnées fournies sont configurées dans `assets/js/site-config.js`. Si elles changent, modifier uniquement les valeurs confirmées :

```js
window.KIS_CONFIG = {
  email: "adresse-confirmée",
  whatsapp: "numéro-international-en-chiffres"
};
```

Pour WhatsApp, saisir uniquement les chiffres du numéro international, sans `+`, espaces ni tirets. Avec une adresse e-mail configurée, le formulaire prépare un message dans le logiciel de messagerie de l’utilisateur. Avec WhatsApp configuré, il peut ouvrir un message prérempli. Dans les deux cas, l’utilisateur vérifie puis envoie le message. Aucun serveur ni stockage de formulaire n’est inclus dans cette V1.

## Vérifications avant toute diffusion

Lire [A-CONFIRMER.md](A-CONFIRMER.md) pour les informations commerciales et techniques à valider. Certaines captures affichent des noms ou d’autres informations d’exemple; vérifier qu’elles sont fictives ou les anonymiser avant toute publication. Ce projet reste local et n’a pas été publié.
