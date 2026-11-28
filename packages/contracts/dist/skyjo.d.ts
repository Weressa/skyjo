import { z } from "zod";
export declare const SKYJO_BOARD_ROWS = 3;
export declare const SKYJO_BOARD_COLUMNS = 4;
export type SkyjoSeat = {
    playerId: string;
    username: string;
};
export type SkyjoPhase = {
    kind: "setup";
} | {
    kind: "turn";
    playerId: string;
    step: "draw" | "resolve-draw" | "reveal";
} | {
    kind: "round-end";
} | {
    kind: "match-end";
};
export type SkyjoPublicCard = {
    kind: "hidden";
    value?: never;
} | {
    kind: "revealed";
    value: number;
} | {
    kind: "removed";
    value?: never;
};
export type SkyjoPublicSeat = SkyjoSeat & {
    board: readonly SkyjoPublicCard[];
    totalScore: number;
};
export type SkyjoRoundResult = {
    roundNumber: number;
    finisherId: string;
    scores: readonly {
        playerId: string;
        raw: number;
        awarded: number;
    }[];
};
export type SkyjoPublicState = {
    roundNumber: number;
    phase: SkyjoPhase;
    seats: readonly SkyjoPublicSeat[];
    drawPileCount: number;
    discardTop: number | null;
    finisherId: string | null;
    history: readonly SkyjoRoundResult[];
};
declare const drawSourceSchema: z.ZodEnum<["deck", "discard"]>;
export type SkyjoDrawnCard = {
    source: z.infer<typeof drawSourceSchema>;
    value: number;
};
export type SkyjoSeatState = {
    playerId: string;
    drawnCard: SkyjoDrawnCard | null;
};
export type SkyjoSnapshot = {
    matchId: string;
    roomId: string;
    revision: number;
    public: SkyjoPublicState;
    you: SkyjoSeatState | null;
};
export type StartMatchResult = {
    matchId: string;
};
declare const skyjoCommandSchema: z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
    type: z.ZodLiteral<"reveal">;
    slotIndex: z.ZodNumber;
}, "strict", z.ZodTypeAny, {
    type: "reveal";
    slotIndex: number;
}, {
    type: "reveal";
    slotIndex: number;
}>, z.ZodObject<{
    type: z.ZodLiteral<"draw">;
    source: z.ZodEnum<["deck", "discard"]>;
}, "strict", z.ZodTypeAny, {
    type: "draw";
    source: "deck" | "discard";
}, {
    type: "draw";
    source: "deck" | "discard";
}>, z.ZodObject<{
    type: z.ZodLiteral<"swap">;
    slotIndex: z.ZodNumber;
}, "strict", z.ZodTypeAny, {
    type: "swap";
    slotIndex: number;
}, {
    type: "swap";
    slotIndex: number;
}>, z.ZodObject<{
    type: z.ZodLiteral<"discard">;
}, "strict", z.ZodTypeAny, {
    type: "discard";
}, {
    type: "discard";
}>, z.ZodObject<{
    type: z.ZodLiteral<"next-round">;
}, "strict", z.ZodTypeAny, {
    type: "next-round";
}, {
    type: "next-round";
}>]>;
export type SkyjoCommand = z.infer<typeof skyjoCommandSchema>;
export declare const gameSubscribeSchema: z.ZodObject<{
    matchId: z.ZodString;
}, "strict", z.ZodTypeAny, {
    matchId: string;
}, {
    matchId: string;
}>;
export type GameSubscribeRequest = z.infer<typeof gameSubscribeSchema>;
export declare const gameCommandSchema: z.ZodObject<{
    matchId: z.ZodString;
} & {
    expectedRevision: z.ZodNumber;
    command: z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
        type: z.ZodLiteral<"reveal">;
        slotIndex: z.ZodNumber;
    }, "strict", z.ZodTypeAny, {
        type: "reveal";
        slotIndex: number;
    }, {
        type: "reveal";
        slotIndex: number;
    }>, z.ZodObject<{
        type: z.ZodLiteral<"draw">;
        source: z.ZodEnum<["deck", "discard"]>;
    }, "strict", z.ZodTypeAny, {
        type: "draw";
        source: "deck" | "discard";
    }, {
        type: "draw";
        source: "deck" | "discard";
    }>, z.ZodObject<{
        type: z.ZodLiteral<"swap">;
        slotIndex: z.ZodNumber;
    }, "strict", z.ZodTypeAny, {
        type: "swap";
        slotIndex: number;
    }, {
        type: "swap";
        slotIndex: number;
    }>, z.ZodObject<{
        type: z.ZodLiteral<"discard">;
    }, "strict", z.ZodTypeAny, {
        type: "discard";
    }, {
        type: "discard";
    }>, z.ZodObject<{
        type: z.ZodLiteral<"next-round">;
    }, "strict", z.ZodTypeAny, {
        type: "next-round";
    }, {
        type: "next-round";
    }>]>;
}, "strict", z.ZodTypeAny, {
    matchId: string;
    expectedRevision: number;
    command: {
        type: "reveal";
        slotIndex: number;
    } | {
        type: "draw";
        source: "deck" | "discard";
    } | {
        type: "swap";
        slotIndex: number;
    } | {
        type: "discard";
    } | {
        type: "next-round";
    };
}, {
    matchId: string;
    expectedRevision: number;
    command: {
        type: "reveal";
        slotIndex: number;
    } | {
        type: "draw";
        source: "deck" | "discard";
    } | {
        type: "swap";
        slotIndex: number;
    } | {
        type: "discard";
    } | {
        type: "next-round";
    };
}>;
export type GameCommandRequest = z.infer<typeof gameCommandSchema>;
export {};
