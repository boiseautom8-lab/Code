-- Script client principal
-- Tout ce qui est ici s'exécute sur l'ordinateur de chaque joueur (StarterPlayerScripts)

local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Hello = require(ReplicatedStorage.Shared.Hello)

print("[Client] Rojo est connecté !", Hello.message)
