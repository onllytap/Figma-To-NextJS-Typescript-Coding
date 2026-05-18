<a name="top"></a>

<!-- En-tête dynamique du projet -->
<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0ea5e9&height=220&section=header&text=OmniDash&fontSize=60&fontAlignY=38&desc=Plateforme%20B2B%20Full-Stack%20|%20SaaS%20|%20S%C3%A9curis%C3%A9e&descAlignY=58&descSize=20&fontColor=ffffff" alt="Header Banner" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Status-Completed-success?style=for-the-badge&color=0ea5e9" alt="Status" />
  <img src="https://img.shields.io/badge/Version-1.0.0-blue?style=for-the-badge&color=0284c7" alt="Version" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge&color=0369a1" alt="License" />
</p>

---

## 📖 Le Cas Client & L'Hypothèse

**Le contexte client :** 
Une entreprise de taille moyenne dans le secteur de la distribution B2B gérait historiquement ses flux d'inventaire et ses données clients via de multiples feuilles de calcul Excel éparpillées entre différents services. Ce fonctionnement fragmenté entraînait des pertes de données récurrentes, des erreurs humaines fréquentes lors des saisies, un manque de visibilité en temps réel sur les stocks, et de sérieuses vulnérabilités en termes de confidentialité.

**L'hypothèse de départ :** 
En concevant une application web centralisée sur mesure, dotée d'une base de données relationnelle stricte et d'une interface utilisateur ultra-réactive, il est possible de :
1. **Réduire de 50 %** le temps passé à la saisie manuelle et administrative.
2. **Éliminer totalement** la redondance et la perte des données.
3. **Garantir un accès sécurisé** et conditionné par le rôle de chaque employé (RBAC - Role-Based Access Control).

---

## 💡 L'Idée

L'idée principale derrière ce projet était de construire un tableau de bord interactif de type SaaS (Software as a Service) qui ne se contente pas d'afficher des données statiques, mais qui agit comme un véritable outil d'aide à la décision quotidien. 

Le système devait impérativement intégrer :
- 📊 **Une vue panoramique** de l'activité en temps réel grâce à des métriques clés.
- 🔐 **Une gestion granulaire des droits** permettant de séparer les actions des Administrateurs, des Managers et des Employés.
- 🛡️ **Un flux de données sécurisé** de bout en bout pour protéger les informations sensibles des clients et de l'entreprise face aux menaces web actuelles.

---

## ⚙️ Comment ça fonctionne

L'application repose sur une architecture client-serveur découplée moderne pour garantir scalabilité, maintenabilité et haute performance.

- **Le flux d'authentification :** Lorsqu'un utilisateur tente de se connecter, ses identifiants sont cryptés et envoyés au serveur. Après vérification par l'algorithme de hachage, un token JWT (JSON Web Token) est généré. Ce token est ensuite stocké de manière hautement sécurisée côté client, empêchant son accès par des scripts malveillants.
- **Le routage et la navigation :** Le front-end intercepte toutes les navigations, assurant une expérience utilisateur extrêmement fluide, sans aucun rechargement de page (Single Page Application). Si une page requiert des droits spécifiques, le système vérifie la validité du token avant même de tenter d'afficher l'interface.
- **Le traitement des données :** Toute action déclenche une requête API (REST). Le back-end intercepte cette requête, valide formellement le format des données reçues avec Zod, puis interroge la base de données à travers l'ORM Prisma, et renvoie enfin une réponse structurée en JSON.
- **La réactivité :** Les composants de l'interface graphique "écoutent" activement les réponses du serveur et se mettent à jour instantanément, offrant un retour visuel immédiat.

---

## 🧰 Les Technologies Utilisées

Ce projet a été construit avec ma stack technologique de prédilection, choisie pour construire des applications scalables, typées et modernes.

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
</p>
<p align="center">
  <img src="https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express.js-404D59?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white" alt="Prisma" />
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker" />
</p>

---

## 🔄 Le Processus de Développement

La création de cette application a suivi une méthodologie de développement rigoureuse :

1. 📝 **Cadrage et Architecture :** Définition précise du besoin fonctionnel, modélisation conceptuelle (MCD/MLD), et création des maquettes de l'interface utilisateur.
2. 🏗️ **Initialisation de l'Environnement :** Configuration complète du repository, mise en place stricte des règles de linting, et configuration de TypeScript.
3. ⚙️ **Développement du Back-end :** Écriture du schéma Prisma, génération des tables, et création méthodique des endpoints de l'API avec intégration systématique des middlewares de sécurité.
4. 🎨 **Développement du Front-end :** Intégration pixel-perfect de l'interface, création d'une bibliothèque de composants réutilisables, et connexion à l'API back-end.
5. 🛡️ **Phase de Test et Sécurisation :** Vérification approfondie de l'intégrité des données, et audit préventif des failles de sécurité web les plus courantes (XSS, CSRF, Injections).
6. 🚀 **Mise en Production :** Déploiement optimisé du front-end et hébergement de la base de données sur des serveurs cloud sécurisés.

---

## 🎓 À Propos de Moi & Mon Apprentissage

<p align="center">
  <strong>Je m'appelle Théo, j'ai 18 ans et je suis basé à Chartres, France 🇫🇷.</strong>
</p>

Développeur fullstack junior ambitieux, je suis passionné par la création de produits SaaS performants, de plateformes professionnelles et d'interfaces utilisateur hautement interactives. Je crois fermement en l'importance d'écrire un code propre, typé et maintenable.

**Mon parcours chez Via Formation :**
La réalisation d'OmniDash, alliant des logiques métier complexes côté serveur et une forte exigence en matière de sécurité, n'est pas le fruit du hasard. J'ai validé mon niveau **Bac +2 en Développement Fullstack chez Via Formation**. Ce cursus intensif m'a permis d'assimiler les meilleures pratiques du développement web moderne, de penser "Architecture globale", et de maîtriser la stack que j'utilise aujourd'hui au quotidien. C'est grâce à cette solide pédagogie que j'ai pu traduire un besoin métier complexe en une solution technologique prête pour la production.

**Ma vision et mes objectifs :**
- 🛡️ **Cybersécurité :** Au-delà du développement pur, je porte un fort intérêt à la sécurité des applications web (protection des API, workflows d'authentification sûrs, sécurisation des données). Je considère qu'un bon développeur doit savoir protéger les systèmes qu'il construit face aux menaces modernes.
- 🤖 **Ingénierie IA :** Mon ambition à long terme est d'évoluer vers l'ingénierie en Intelligence Artificielle, afin de faire le pont entre des architectures web robustes et des systèmes intelligents (intégration d'agents IA autonomes, LLMs).

<p align="center">
  <a href="mailto:claxpureuf@gmail.com">
    <img src="https://img.shields.io/badge/Email-Contact_Me-informational?style=for-the-badge&logo=gmail&color=2563eb" alt="Email" />
  </a>
  <a href="https://www.linkedin.com/in/theo-s-782851350/">
    <img src="https://img.shields.io/badge/LinkedIn-Connect-blue?style=for-the-badge&logo=linkedin&color=0077b5" alt="LinkedIn" />
  </a>
  <a href="https://www.byt0.xyz/">
    <img src="https://img.shields.io/badge/Portfolio-byt0.xyz-blue?style=for-the-badge&logo=awesomelists&logoColor=white&color=0284c7" alt="Portfolio" />
  </a>
</p>

---

<!-- Pied de page dynamique -->
<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&height=120&color=0ea5e9&section=footer" alt="Footer Banner" />
</p>

<br />
<p align="center">
  <a href="#top">
    <img src="https://img.shields.io/badge/Back%20to%20the%20Top-2d2d2d?style=for-the-badge&logo=github&logoColor=white" alt="Back to the Top"/>
  </a>
</p>
