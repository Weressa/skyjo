export declare const skyjoSnapshotSample: {
    readonly matchId: "sample-match";
    readonly roomId: "demo";
    readonly revision: 18;
    readonly public: {
        readonly roundNumber: 1;
        readonly phase: {
            readonly kind: "turn";
            readonly playerId: "00000000-0000-4000-8000-000000000001";
            readonly step: "resolve-draw";
        };
        readonly seats: readonly [{
            readonly playerId: "00000000-0000-4000-8000-000000000001";
            readonly username: "Alex";
            readonly totalScore: 0;
            readonly board: readonly [{
                readonly kind: "removed";
            }, {
                readonly kind: "revealed";
                readonly value: -1;
            }, {
                readonly kind: "hidden";
            }, {
                readonly kind: "hidden";
            }, {
                readonly kind: "removed";
            }, {
                readonly kind: "revealed";
                readonly value: 5;
            }, {
                readonly kind: "hidden";
            }, {
                readonly kind: "hidden";
            }, {
                readonly kind: "removed";
            }, {
                readonly kind: "hidden";
            }, {
                readonly kind: "revealed";
                readonly value: 8;
            }, {
                readonly kind: "hidden";
            }];
        }, {
            readonly playerId: "00000000-0000-4000-8000-000000000002";
            readonly username: "Sam";
            readonly totalScore: 0;
            readonly board: readonly [{
                readonly kind: "hidden";
            }, {
                readonly kind: "revealed";
                readonly value: 5;
            }, {
                readonly kind: "hidden";
            }, {
                readonly kind: "hidden";
            }, {
                readonly kind: "hidden";
            }, {
                readonly kind: "hidden";
            }, {
                readonly kind: "hidden";
            }, {
                readonly kind: "revealed";
                readonly value: 6;
            }, {
                readonly kind: "hidden";
            }, {
                readonly kind: "hidden";
            }, {
                readonly kind: "hidden";
            }, {
                readonly kind: "hidden";
            }];
        }];
        readonly drawPileCount: 119;
        readonly discardTop: 7;
        readonly finisherId: null;
        readonly history: readonly [];
    };
    readonly you: {
        readonly playerId: "00000000-0000-4000-8000-000000000001";
        readonly drawnCard: {
            readonly source: "deck";
            readonly value: 2;
        };
    };
};
