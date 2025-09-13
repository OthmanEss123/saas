# Dépendances nécessaires pour le système de facturation

## 📦 Dépendances à ajouter

Ajoutez ces dépendances à votre `package.json` :

```bash
npm install stripe nodemailer @types/nodemailer
```

Ou avec yarn :
```bash
yarn add stripe nodemailer @types/nodemailer
```

## 📋 Dépendances détaillées

### Production
```json
{
  "stripe": "^14.0.0",
  "nodemailer": "^6.9.0"
}
```

### Développement
```json
{
  "@types/nodemailer": "^6.4.0"
}
```

## 🔧 Configuration après installation

### 1. Variables d'environnement
Créez un fichier `.env.local` à la racine du projet :

```env
# Stripe Configuration
STRIPE_SECRET_KEY=sk_test_your_secret_key_here
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_publishable_key_here

# Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
FROM_EMAIL=noreply@yourcompany.com
FROM_NAME=Votre Entreprise

# Application Configuration
NEXT_PUBLIC_BASE_URL=http://localhost:3000
COMPANY_NAME=Votre Entreprise
```

### 2. Configuration Stripe

1. Créez un compte sur [stripe.com](https://stripe.com)
2. Récupérez vos clés API dans le dashboard
3. Configurez un webhook pointant vers : `https://votre-domaine.com/api/webhooks/stripe`
4. Événements à écouter :
   - `payment_intent.succeeded`
   - `payment_intent.payment_failed`
   - `payment_intent.canceled`
   - `checkout.session.completed`

### 3. Configuration Email

#### Gmail
1. Activez l'authentification à 2 facteurs
2. Générez un mot de passe d'application
3. Utilisez ce mot de passe dans `SMTP_PASSWORD`

#### Autres fournisseurs
- **Outlook/Hotmail** : `smtp-mail.outlook.com:587`
- **Yahoo** : `smtp.mail.yahoo.com:587`
- **OVH** : `ssl0.ovh.net:587`

## 🚀 Test de l'installation

### 1. Test Stripe
```bash
curl -X GET http://localhost:3000/api/stripe/create-payment-intent
```

### 2. Test Email
Créez une facture et testez l'envoi d'email.

### 3. Test Webhooks
Utilisez Stripe CLI pour tester les webhooks :
```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

## 🔍 Vérification des imports

Assurez-vous que tous les imports fonctionnent :

```typescript
// Dans vos fichiers API
import Stripe from 'stripe'
import nodemailer from 'nodemailer'

// Les types sont automatiquement disponibles
import { Invoice, Payment } from '@/lib/types/invoice'
```

## 📝 Notes importantes

1. **Stripe** : Utilisez les clés de test pour le développement
2. **Email** : Testez avec Gmail en premier
3. **Webhooks** : Utilisez ngrok pour le développement local
4. **Sécurité** : Ne commitez jamais vos clés API

## 🐛 Résolution de problèmes

### Erreur "Module not found"
```bash
npm install --save-dev @types/node
```

### Erreur Stripe
- Vérifiez vos clés API
- Assurez-vous d'utiliser la bonne version de l'API Stripe

### Erreur Email
- Vérifiez la configuration SMTP
- Testez avec un compte Gmail simple
- Vérifiez les ports et firewall

---

Une fois ces dépendances installées et configurées, votre système de facturation sera entièrement fonctionnel !





