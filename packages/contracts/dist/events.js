// Shared event names prevent client/server protocol typos.
export const EVENTS = {
    LOBBY_JOIN: "lobby:join",
    LOBBY_CHANGED: "lobby:changed",
    LOBBY_KICKED: "lobby:kicked",
    GAME_SUBSCRIBE: "game:subscribe",
    GAME_COMMAND: "game:command",
    GAME_SNAPSHOT: "game:snapshot",
};
