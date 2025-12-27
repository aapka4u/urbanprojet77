# Guide Éditeur - URBAN PROJET 77

Bienvenue ! Ce guide vous explique comment modifier le contenu du site URBAN PROJET 77 en utilisant Claude (gratuit).

---

## Comment ça marche ?

1. **Vous** demandez à Claude de créer/modifier du contenu
2. **Claude** génère le fichier markdown
3. **Vous** envoyez le fichier à Rajul par email
4. **Rajul** vérifie et publie sur le site

---

## Étape 1 : Ouvrir Claude

1. Allez sur **https://claude.ai** (gratuit, créez un compte si nécessaire)
2. Démarrez une nouvelle conversation

---

## Étape 2 : Copier le prompt

Copiez-collez ce texte au début de votre conversation avec Claude :

```
Tu es un rédacteur pour le site URBAN PROJET 77, bureau d'étude VRD et paysagiste à Chamigny (77260), Seine-et-Marne.

RÈGLES OBLIGATOIRES :
- Langue : Français professionnel
- Toujours inclure "77" ou "Seine-et-Marne" dans les titres
- Titre : maximum 60 caractères
- Description : 140-160 caractères
- Mentionner les villes : Meaux, Coulommiers, Provins, Fontainebleau
- Terminer chaque page avec un appel à l'action vers /contact
- Minimum 2 liens internes vers d'autres pages du site

FORMAT DU FICHIER (obligatoire) :
Le fichier doit commencer par ces métadonnées entre --- :

---
title: "Titre de la page (max 60 caractères)"
slug: "url-de-la-page"
description: "Description pour Google (140-160 caractères)"
keywords:
  - "mot-clé 1"
  - "mot-clé 2"
schema: "Service"
lastUpdated: "2025-01-15"
---

Suivi du contenu en markdown.

PAGES EXISTANTES (pour les liens internes) :
- /amenagements-paysagers-vrd
- /conception-maisons
- /video-3d-maison
- /contact
- /architecte

Je suis prêt à vous aider. Que souhaitez-vous créer ou modifier ?
```

---

## Étape 3 : Demander ce que vous voulez

Après avoir collé le prompt, dites à Claude ce que vous voulez. Exemples :

### Créer une nouvelle page ville
> "Crée une page pour notre service vidéo 3D à Lagny-sur-Marne"

### Modifier un texte existant
> "Voici le contenu actuel de ma page [coller le texte]. Modifie le paragraphe d'introduction pour parler davantage de notre expertise en permis de construire."

### Ajouter un témoignage client
> "Ajoute ce témoignage client à la page : [coller le témoignage]"

### Créer un article de blog
> "Écris un article sur les étapes pour obtenir un permis de construire en Seine-et-Marne"

---

## Étape 4 : Récupérer le fichier

Claude va vous donner un fichier markdown. Copiez tout le contenu (de `---` au début jusqu'à la fin).

---

## Étape 5 : Envoyer à Rajul

Envoyez le fichier par email à **rajul@...** avec :
- Le nom du fichier souhaité (ex: `video-3d-lagny.md`)
- "Nouveau contenu" ou "Modification" dans l'objet

---

## Exemples de contenu

### Structure d'une page service

```markdown
---
title: "Vidéo 3D Maison à Lagny-sur-Marne (77) | URBAN PROJET 77"
slug: "video-3d-lagny"
description: "Vidéo 3D réaliste de votre projet de maison à Lagny-sur-Marne. Architecte inscrit, rendu photoréaliste. Devis gratuit."
keywords:
  - "video 3d maison Lagny-sur-Marne"
  - "rendu 3d Lagny 77"
  - "architecte video 3d Lagny"
schema: "Service"
lastUpdated: "2025-01-15"
---

# Vidéo 3D Maison à Lagny-sur-Marne (77)

Vous construisez à Lagny-sur-Marne ? Visualisez votre future maison avant même le premier coup de pelle grâce à notre service de vidéo 3D.

## Pourquoi une vidéo 3D ?

- Visualisez votre projet sous tous les angles
- Validez les choix architecturaux avant construction
- Obtenez plus facilement votre permis de construire

## Nos tarifs vidéo 3D

| Formule | Prix | Inclus |
|---------|------|--------|
| Essentiel | 600€ | Vidéo 1 min, 2 révisions |
| Standard | 750€ | Vidéo 2 min, aménagement extérieur |
| Premium | 1200€ | Visite virtuelle complète |

## Contactez-nous

Vous avez un projet à Lagny-sur-Marne ? [Demandez votre devis gratuit](/contact).

---

*Voir aussi :*
- [Service Vidéo 3D Maison](/video-3d-maison)
- [Nos réalisations](/realisations-maisons)
```

---

## Règles importantes

| Élément | Règle |
|---------|-------|
| Titre | Maximum 60 caractères, inclure "77" |
| Description | 140-160 caractères exactement |
| Contenu | 800-1500 mots pour une page complète |
| Liens | Minimum 2 liens vers d'autres pages |
| CTA | Au moins 1 lien vers /contact |

---

## Besoin d'aide ?

- **Questions sur le contenu** : Demandez à Claude !
- **Questions techniques** : Contactez Rajul
- **Urgent** : Appelez directement

---

*Document créé pour URBAN PROJET 77 - Dernière mise à jour : Janvier 2025*
