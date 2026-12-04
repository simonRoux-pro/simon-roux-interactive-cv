# Configuration du formulaire de contact

Le formulaire de contact utilise Resend pour envoyer les emails. Voici comment le configurer :

## 1. Créer un compte Resend

1. Allez sur [resend.com](https://resend.com)
2. Créez un compte gratuit (100 emails/jour gratuits)
3. Vérifiez votre email

## 2. Obtenir votre clé API

1. Dans votre dashboard Resend, allez dans **API Keys**
2. Cliquez sur **Create API Key**
3. Donnez-lui un nom (ex: "Portfolio Contact")
4. Copiez la clé API (commence par `re_`)

## 3. Configurer sur Vercel

1. Allez sur [vercel.com](https://vercel.com)
2. Ouvrez votre projet
3. Allez dans **Settings** > **Environment Variables**
4. Ajoutez une variable :
   - **Name**: `RESEND_API_KEY`
   - **Value**: votre clé API (ex: `re_xxxxxxxxxxxxxxxxxxxxx`)
5. Sélectionnez tous les environnements (Production, Preview, Development)
6. Cliquez sur **Save**

## 4. (Optionnel) Configurer un domaine personnalisé

Pour utiliser votre propre domaine d'envoi (au lieu de `onboarding@resend.dev`) :

1. Dans Resend, allez dans **Domains**
2. Ajoutez votre domaine
3. Suivez les instructions pour vérifier le domaine (DNS)
4. Une fois vérifié, modifiez `api/contact.ts` ligne 20 :
   ```typescript
   from: "Portfolio Contact <contact@votredomaine.com>",
   ```

## 5. Redéployer

Après avoir ajouté la variable d'environnement, redéployez votre projet :
- Vercel redéploiera automatiquement, ou
- Utilisez `npx vercel --prod` en local

## Test

Une fois configuré, testez le formulaire de contact sur votre site. Vous devriez recevoir les emails à `pro.simon.roux@gmail.com`.

## Alternative : Utiliser EmailJS (plus simple mais moins flexible)

Si vous préférez une solution plus simple sans configuration serveur, je peux modifier le code pour utiliser EmailJS à la place.
