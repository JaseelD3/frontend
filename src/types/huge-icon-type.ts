// src/types/hugeicons.ts

import { HugeiconsIcon } from "@hugeicons/react";

/**
 * Hugeicons icon type
 * Extracted from HugeiconsIcon props so it always stays correct.
 */
export type HugeIconType = Parameters<typeof HugeiconsIcon>[0]["icon"];