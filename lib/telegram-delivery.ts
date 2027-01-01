// Telegram can retry an update after a connection interruption.
// A D1 lease serializes delivery across Worker instances, without keeping message content.
export const DELIVERY_LEASE_MS = 10 * 60_000
export const DELIVERY_RETENTION_MS = 48 * 60 * 60_000
export type DeliveryResult = 'processed' | 'duplicate' | 'busy' | 'invalid'

export async function processDelivery(
  db: D1Database, updateId: unknown, process: () => Promise<void>, now = Date.now()
): Promise<DeliveryResult> {
  if (typeof updateId !== 'number' || !Number.isSafeInteger(updateId) || updateId < 0) return 'invalid'
  const token = crypto.randomUUID()
  const claim = await db.prepare(`INSERT INTO telegram_delivery (update_id, lease_token, updated_at, completed)
    VALUES (?, ?, ?, 0)
    ON CONFLICT(update_id) DO UPDATE SET lease_token=excluded.lease_token, updated_at=excluded.updated_at
    WHERE telegram_delivery.completed=0 AND telegram_delivery.updated_at<=?`)
    .bind(updateId, token, now, now - DELIVERY_LEASE_MS).run()
  if (!claim.meta.changes) {
    const state = await db.prepare('SELECT completed FROM telegram_delivery WHERE update_id=?').bind(updateId).first<{completed:number}>()
    return state?.completed === 1 ? 'duplicate' : 'busy'
  }
  try {
    await process()
  } catch (error) {
    // Release only our own claim so a transient failure can be retried.
    await db.prepare('DELETE FROM telegram_delivery WHERE update_id=? AND lease_token=? AND completed=0').bind(updateId, token).run()
    throw error
  }
  // A stale Worker must never overwrite a newer lease.
  const finish = await db.prepare('UPDATE telegram_delivery SET completed=1, updated_at=? WHERE update_id=? AND lease_token=?')
    .bind(Date.now(), updateId, token).run()
  return finish.meta.changes ? 'processed' : 'busy'
}

export async function purgeDeliveries(db: D1Database, now = Date.now()) {
  // Limit each hourly cleanup to avoid a large single write on a busy database.
  await db.prepare(`DELETE FROM telegram_delivery WHERE update_id IN (
    SELECT update_id FROM telegram_delivery WHERE updated_at<? ORDER BY updated_at LIMIT 5000
  )`).bind(now - DELIVERY_RETENTION_MS).run()
}
