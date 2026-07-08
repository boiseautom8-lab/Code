# Projet Roblox (synchronisé avec Rojo)

Ce dossier contient le code du jeu Roblox. Les scripts vivent ici, sur GitHub,
et sont synchronisés vers Roblox Studio grâce à [Rojo](https://rojo.space).

## Structure

```
roblox/
├── default.project.json   → décrit où chaque dossier va dans Studio
└── src/
    ├── server/            → ServerScriptService (code serveur)
    ├── client/            → StarterPlayerScripts (code client)
    └── shared/            → ReplicatedStorage.Shared (modules partagés)
```

## Installation (à faire une seule fois, sur ton PC)

### 1. Installer le plugin Rojo dans Roblox Studio

- Ouvre ce lien et clique **Installer** :
  https://create.roblox.com/store/asset/13916111004/Rojo
- Ou dans Studio : onglet **Plugins** → **Marketplace** → cherche « Rojo ».

### 2. Installer l'outil Rojo en ligne de commande

**Option simple (Windows)** : télécharge `rojo.exe` depuis
https://github.com/rojo-rbx/rojo/releases (fichier `rojo-x.x.x-windows-x86_64.zip`),
dézippe-le dans ce dossier `roblox/`.

**Option propre (recommandée)** : installe [Rokit](https://github.com/rojo-rbx/rokit),
puis dans un terminal :

```
cd roblox
rokit install
```

## Utilisation (à chaque session de travail)

1. Récupère la dernière version du code :
   ```
   git pull
   ```
2. Lance le serveur Rojo dans un terminal :
   ```
   cd roblox
   rojo serve
   ```
3. Ouvre ta place dans Roblox Studio.
4. Onglet **Plugins** → clique **Rojo** → **Connect**.
5. C'est tout ! Les scripts du dépôt apparaissent dans Studio et se mettent
   à jour en direct à chaque modification des fichiers.

Pour vérifier que ça marche : lance le jeu (Play) dans Studio et regarde la
sortie (Output). Tu dois voir :

```
[Serveur] Rojo est connecté ! Hello depuis GitHub 🎉
[Client] Rojo est connecté ! Hello depuis GitHub 🎉
```

## Important à savoir

- **Le code coule dans un seul sens : GitHub → Studio.** Ne modifie pas les
  scripts synchronisés directement dans Studio, tes changements seraient
  écrasés. Demande plutôt les changements à Claude (ou édite les fichiers
  `.luau` ici).
- **Les maps, modèles 3D, terrains, etc. restent dans Studio.** Rojo ne
  synchronise que ce qui est décrit dans `default.project.json` — le reste
  de ta place n'est pas touché.
