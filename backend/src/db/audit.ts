import type { Request } from "express";
import { query } from "./pool.js";

export async function writeAudit(params: {
  req?: Request;
  action: string;
  entityType?: string;
  entityId?: string | null;
  metadata?: Record<string, unknown>;
}) {
  await query(
    `INSERT INTO audit_logs (user_id, action, entity_type, entity_id, metadata, ip_address)
     VALUES ($1, $2, $3, $4, $5::jsonb, $6)`,
    [
      params.req?.user?.id ?? null,
      params.action,
      params.entityType ?? null,
      params.entityId ?? null,
      JSON.stringify(params.metadata ?? {}),
      params.req?.ip ?? null,
    ],
  );
}
