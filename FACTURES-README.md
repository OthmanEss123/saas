# Système de Facturation - Factures Dashboard

## Vue d'ensemble

Ce système de facturation complet comprend toutes les fonctionnalités demandées :

### ✅ Fonctionnalités implémentées

#### 🏠 Dashboard principal
- **Localisation** : `app/Factures-dashboard/page.tsx`
- Statistiques en temps réel (chiffre d'affaires, factures payées, en retard, etc.)
- Vue d'ensemble des factures récentes
- Alertes pour les factures en retard
- Navigation rapide vers les différentes sections

#### 📊 États des factures
- **Brouillon** : Factures en cours de création
- **Émise** : Factures envoyées au client
- **Payée** : Factures entièrement payées
- **Partiellement payée** : Factures avec paiements partiels
- **En retard** : Factures échues non payées
- **Avoir** : Notes de crédit et avoirs

#### 🔢 Système de numérotation configurable
- **Localisation** : `components/factures/numbering-config.tsx`
- Format configurable : `INV-{YYYY}-{SEQ5}`, `FAC-{YYYY}-{SEQ3}`, etc.
- Variables disponibles : `{YYYY}`, `{MM}`, `{SEQ5}`, `{SEQ3}`, `{SEQ}`
- Gestion de plusieurs configurations (factures, avoirs, devis)
- Séquence automatique par année

#### 💳 Système de paiements
- **Enregistrement manuel** : Virements, chèques, espèces
- **Intégration Stripe** : Paiements en ligne sécurisés
- **Webhooks Stripe** : Mise à jour automatique des statuts
- **Suivi des paiements** : Historique complet
- **Acomptes et échéances** : Gestion des paiements échelonnés

#### 📄 Exports PDF et CSV
- **PDF** : Factures formatées avec design professionnel
- **CSV** : Export des données pour Excel
- **Filtres** : Par statut, période, client
- **Détails** : Option d'inclure les articles

#### 📧 Envoi d'emails avec paiement Stripe
- **Templates HTML** : Emails professionnels
- **Liens de paiement** : Boutons Stripe Checkout intégrés
- **Pièces jointes** : PDF automatiquement attaché
- **Configuration SMTP** : Support de tous les fournisseurs

## 📁 Structure des fichiers

```
app/Factures-dashboard/
├── layout.tsx                 # Layout principal avec sidebar
├── page.tsx                   # Dashboard principal
├── factures/
│   ├── page.tsx              # Liste des factures
│   └── [id]/
│       └── page.tsx          # Détail d'une facture
├── paiements/
│   └── page.tsx              # Gestion des paiements
├── avoirs/
│   └── page.tsx              # Gestion des avoirs
└── parametres/
    └── page.tsx              # Configuration du système

components/factures/
├── invoice-status-badge.tsx   # Badges de statut
├── invoice-status-filter.tsx  # Filtres par statut
├── numbering-config.tsx       # Configuration numérotation
├── export-dialog.tsx          # Dialog d'export
└── send-email-dialog.tsx      # Dialog d'envoi email

lib/
├── types/invoice.ts           # Types TypeScript
├── utils/invoice-utils.ts     # Utilitaires facturation
└── utils/export-utils.ts      # Utilitaires d'export

app/api/
├── webhooks/stripe/           # Webhooks Stripe
├── stripe/                    # APIs Stripe
├── export/invoices/           # APIs d'export
└── email/send-invoice/        # API d'envoi email
```

## 🚀 Installation et configuration

### 1. Dépendances nécessaires

Ajoutez ces dépendances à votre `package.json` :

```json
{
  "dependencies": {
    "stripe": "^14.0.0",
    "nodemailer": "^6.9.0",
    "@types/nodemailer": "^6.4.0"
  }
}
```

### 2. Variables d'environnement

Créez un fichier `.env.local` :

```env
# Stripe
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...

# Email SMTP
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
FROM_EMAIL=noreply@yourcompany.com
FROM_NAME=Votre Entreprise

# Application
NEXT_PUBLIC_BASE_URL=http://localhost:3000
COMPANY_NAME=Votre Entreprise
```

### 3. Configuration Stripe

1. Créez un compte Stripe
2. Récupérez vos clés API dans le dashboard
3. Configurez un webhook pointant vers `/api/webhooks/stripe`
4. Événements à écouter :
   - `payment_intent.succeeded`
   - `payment_intent.payment_failed`
   - `payment_intent.canceled`
   - `checkout.session.completed`

## 🔧 Utilisation

### Créer une facture

1. Accédez à `/Factures-dashboard/factures`
2. Cliquez sur "Nouvelle facture"
3. Remplissez les informations client et articles
4. Sauvegardez comme brouillon ou émettez directement

### Envoyer une facture par email

1. Ouvrez une facture
2. Cliquez sur "Envoyer par email"
3. Personnalisez le message
4. Choisissez d'inclure un lien de paiement Stripe
5. Envoyez l'email

### Configurer la numérotation

1. Allez dans `/Factures-dashboard/parametres`
2. Onglet "Numérotation"
3. Créez de nouvelles configurations
4. Définissez les formats souhaités

### Exporter des données

1. Utilisez le bouton "Exporter" sur n'importe quelle page
2. Choisissez le format (PDF, CSV, Excel)
3. Appliquez des filtres si nécessaire
4. Téléchargez le fichier

## 🎨 Personnalisation

### Modifier les templates PDF

Éditez la fonction `generateInvoiceHTML()` dans `lib/utils/export-utils.ts` pour personnaliser :
- Design et couleurs
- Logo de l'entreprise
- Informations de contact
- Mise en page

### Modifier les templates email

Éditez la fonction `generateInvoiceEmailHTML()` dans `app/api/email/send-invoice/route.ts` pour personnaliser :
- Design de l'email
- Message par défaut
- Boutons de paiement
- Footer

### Ajouter de nouveaux statuts

1. Modifiez le type `InvoiceStatus` dans `lib/types/invoice.ts`
2. Ajoutez la configuration dans `components/factures/invoice-status-badge.tsx`
3. Mettez à jour les filtres et utilitaires

## 🔒 Sécurité

- Toutes les clés Stripe sont stockées côté serveur
- Les webhooks sont vérifiés avec la signature Stripe
- Les emails utilisent SMTP sécurisé
- Validation des données côté client et serveur

## 📊 Fonctionnalités avancées

### Acomptes et échéances

- Gestion des paiements échelonnés
- Suivi des acomptes
- Alertes automatiques d'échéance

### Intégrations

- **Stripe** : Paiements en ligne
- **Email** : Envoi automatique
- **PDF** : Génération de factures
- **CSV** : Export de données

### Rapports

- Statistiques en temps réel
- Suivi des encaissements
- Analyse des retards de paiement

## 🐛 Dépannage

### Problèmes Stripe

1. Vérifiez vos clés API
2. Testez les webhooks avec Stripe CLI
3. Consultez les logs dans la console

### Problèmes email

1. Vérifiez la configuration SMTP
2. Testez avec un compte Gmail
3. Vérifiez les ports et firewall

### Problèmes PDF

1. Vérifiez les permissions de fichier
2. Testez avec une facture simple
3. Consultez les erreurs de génération

## 📈 Évolutions futures

- [ ] Intégration comptable (Sage, Ciel)
- [ ] Relances automatiques
- [ ] Templates personnalisables
- [ ] Multi-devises
- [ ] API REST complète
- [ ] Mobile app
- [ ] Analytics avancés

## 🤝 Support

Pour toute question ou problème :
1. Consultez la documentation Stripe
2. Vérifiez les logs de l'application
3. Testez avec des données de démonstration

---

**Note** : Ce système est prêt pour la production avec quelques adaptations selon vos besoins spécifiques.





