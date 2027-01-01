# Mes Résolutions

Application React Native 0.89 pour suivre ses résolutions sportives annuelles, sans Expo.

## Fonctionnalités

- Onboarding avec un sport principal et au moins un objectif annuel : sorties, distance en km, ou les deux.
- Tableau de bord avec jours restants, progression, distance restante, moyennes et historique des dernières sorties.
- Ajout illimité de sports et enregistrement de leurs sorties.
- Statut mensuel généré en français ou en anglais, partageable via la feuille de partage native.
- Persistance locale avec AsyncStorage.
- Mise en page responsive pour les iPhone Duo et les smartphones pliables.

## Technologies

- React Native 0.89 et TypeScript
- React Navigation native stack
- AsyncStorage
- i18next et react-i18next

## Installation

```sh
npm install
npm start
```

Pour lancer l’application sur un simulateur ou un appareil :

```sh
npm run ios
npm run android
```

## Vérifications

```sh
npm test -- --runInBand
npm run lint
npm run typecheck
```

## Architecture SOLID

- `src/domain` contient les entités, les interfaces de repositories, les cas d’usage et les calculateurs purs.
- `src/infrastructure` contient AsyncStorage, l’horloge, les identifiants, l’i18n et le container d’injection.
- `src/presentation` contient la navigation, les écrans, les composants et l’état React.

Les cas d’usage dépendent d’interfaces de domaine ; les implémentations AsyncStorage sont injectées dans `Container`.

## Écrans large et pliables

Les écrans utilisent une largeur maximale, les safe areas et une grille à deux colonnes à partir de 700 px. Android autorise le redimensionnement de l’activité. iOS autorise plusieurs scènes, le mode non plein écran et les orientations paysage.

Les données restent sur l’appareil et ne sont envoyées à aucun service.
