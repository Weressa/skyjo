import { z } from "zod";
export const SKYJO_BOARD_ROWS = 3;
export const SKYJO_BOARD_COLUMNS = 4;
const drawSourceSchema = z.enum(["deck", "discard"]);
const slotIndexSchema = z.number().int().nonnegative()
    .max(SKYJO_BOARD_ROWS * SKYJO_BOARD_COLUMNS - 1);
const skyjoCommandSchema = z.discriminatedUnion("type", [
    z.object({ type: z.literal("reveal"), slotIndex: slotIndexSchema }).strict(),
    z.object({ type: z.literal("draw"), source: drawSourceSchema }).strict(),
    z.object({ type: z.literal("swap"), slotIndex: slotIndexSchema }).strict(),
    z.object({ type: z.literal("discard") }).strict(),
    z.object({ type: z.literal("next-round") }).strict(),
]);
export const gameSubscribeSchema = z.object({ matchId: z.string().min(1) }).strict();
export const gameCommandSchema = gameSubscribeSchema.extend({
    expectedRevision: z.number().int().nonnegative(),
    command: skyjoCommandSchema,
});
