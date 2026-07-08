-- Script serveur principal
-- Tout ce qui est ici s'exécute côté serveur (ServerScriptService)

local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Players = game:GetService("Players")

local Hello = require(ReplicatedStorage.Shared.Hello)

print("[Serveur] Rojo est connecté !", Hello.message)

Players.PlayerAdded:Connect(function(player)
	print("[Serveur] Bienvenue,", player.Name)
end)
