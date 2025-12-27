# Kit Éditeur - URBAN PROJET 77

Ce dossier contient tout le nécessaire pour permettre au fondateur de créer et modifier le contenu du site sans connaissances techniques.

## Contenu du kit

| Fichier | Description |
|---------|-------------|
| `GUIDE-EDITEUR.md` | Guide complet en français avec instructions pas à pas |
| `PROMPT-CLAUDE.md` | Prompt prêt à copier-coller dans Claude |

## Comment ça marche

```
┌─────────────────┐     ┌─────────────┐     ┌─────────────┐     ┌──────────────┐
│  Fondateur      │────▶│   Claude    │────▶│   Email     │────▶│  Développeur │
│  (claude.ai)    │     │  (gratuit)  │     │  (fichier)  │     │  (déploie)   │
└─────────────────┘     └─────────────┘     └─────────────┘     └──────────────┘
```

1. Le fondateur ouvre claude.ai (gratuit)
2. Colle le prompt de `PROMPT-CLAUDE.md`
3. Demande le contenu souhaité
4. Claude génère le markdown
5. Le fondateur envoie le fichier par email
6. Le développeur review et déploie

## Avantages

- **Gratuit** : Utilise Claude gratuit (pas besoin d'abonnement Pro)
- **Simple** : Pas de Git, pas de code, juste du copier-coller
- **Contrôlé** : Tout passe par une review avant publication
- **SEO** : Le prompt inclut toutes les règles SEO

## Pour le développeur

Quand vous recevez un fichier :

1. Vérifiez le format (frontmatter YAML valide)
2. Vérifiez les règles SEO (titre < 60 chars, description 140-160 chars)
3. Placez dans le bon dossier :
   - Services → `content/services/`
   - Villes → `content/locations/`
   - Réalisations → `content/realisations/`
   - Pages → `content/pages/`
4. Commit et push
5. Vercel déploie automatiquement

## Mise à jour du prompt

Si les services ou les pages changent, mettez à jour `PROMPT-CLAUDE.md` avec les nouvelles informations.
