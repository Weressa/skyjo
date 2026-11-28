import type { LobbyChangedEvent } from "./lobby.js";
import type { GameCommandRequest, GameSubscribeRequest, SkyjoSnapshot } from "./skyjo.js";
export declare const EVENTS: {
    readonly LOBBY_JOIN: "lobby:join";
    readonly LOBBY_CHANGED: "lobby:changed";
    readonly LOBBY_KICKED: "lobby:kicked";
    readonly GAME_SUBSCRIBE: "game:subscribe";
    readonly GAME_COMMAND: "game:command";
    readonly GAME_SNAPSHOT: "game:snapshot";
};
export type Acknowledgement<T> = {
    ok: true;
    data: T;
} | {
    ok: false;
    error: {
        code: string;
        message: string;
    };
};
export type GameSubscribeAck = Acknowledgement<SkyjoSnapshot>;
export type GameCommandAck = Acknowledgement<{
    revision: number;
}>;
export interface ClientToServerEvents {
    "lobby:join": (command: {
        token: string;
    }, acknowledge: (result: Acknowledgement<{
        playerId: string;
        activeMatchId: string | null;
    }>) => void) => void;
    [EVENTS.GAME_SUBSCRIBE]: (request: GameSubscribeRequest, acknowledge: (result: GameSubscribeAck) => void) => void;
    [EVENTS.GAME_COMMAND]: (request: GameCommandRequest, acknowledge: (result: GameCommandAck) => void) => void;
}
export interface ServerToClientEvents {
    "lobby:changed": (event: LobbyChangedEvent) => void;
    "lobby:kicked": () => void;
    [EVENTS.GAME_SNAPSHOT]: (snapshot: SkyjoSnapshot) => void;
}
export interface InterServerEvents {
}
export interface SocketData {
    lobbyPlayerId?: string;
}
