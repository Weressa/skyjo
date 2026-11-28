import { z } from "zod";
// This prototype has exactly one persisted lobby; both applications use its ID.
export const LOBBY_ROOM_ID = "demo";
// Validate untrusted browser input at the API boundary (2-30 visible characters).
export const usernameSchema = z.string().trim().min(2).max(30);
export const registerLobbySchema = z.object({ username: usernameSchema }).strict();
// Validate moderation targets and socket-join payloads before trusting them.
export const playerIdSchema = z.string().uuid();
export const kickPlayerSchema = z.object({ playerId: playerIdSchema }).strict();
// Guest credentials are 32 random bytes encoded as 64 lowercase hex characters.
export const lobbyTokenSchema = z.string().regex(/^[a-f0-9]{64}$/);
export const joinLobbySchema = z.object({ token: lobbyTokenSchema }).strict();
