import { z } from "zod";
export declare const LOBBY_ROOM_ID: "demo";
export declare const usernameSchema: z.ZodString;
export declare const registerLobbySchema: z.ZodObject<{
    username: z.ZodString;
}, "strict", z.ZodTypeAny, {
    username: string;
}, {
    username: string;
}>;
export declare const playerIdSchema: z.ZodString;
export declare const kickPlayerSchema: z.ZodObject<{
    playerId: z.ZodString;
}, "strict", z.ZodTypeAny, {
    playerId: string;
}, {
    playerId: string;
}>;
export declare const lobbyTokenSchema: z.ZodString;
export declare const joinLobbySchema: z.ZodObject<{
    token: z.ZodString;
}, "strict", z.ZodTypeAny, {
    token: string;
}, {
    token: string;
}>;
export type LobbyPlayer = {
    id: string;
    username: string;
    isAdmin: boolean;
};
export type LobbyCredentials = {
    playerId: string;
    token: string;
    revision: number;
};
export type LobbyChangedEvent = {
    revision: number;
};
export type LobbySnapshot = {
    roomId: typeof LOBBY_ROOM_ID;
    revision: number;
    adminPlayerId: string | null;
    players: LobbyPlayer[];
    you: LobbyPlayer;
};
export type ApiError = {
    error: {
        code: string;
        message: string;
    };
};
