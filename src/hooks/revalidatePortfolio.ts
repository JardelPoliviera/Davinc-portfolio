import { revalidatePath, revalidateTag } from 'next/cache'
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from 'payload'

export const PORTFOLIO_TAG = 'portfolio'

/** Expire the cached portfolio data + homepage so the next visitor sees the edit. */
function revalidatePortfolio(logger: { warn: (msg: string) => void }) {
  try {
    revalidateTag(PORTFOLIO_TAG, { expire: 0 })
    revalidatePath('/')
  } catch (err) {
    // Outside a Next.js request there is no cache to invalidate.
    logger.warn(`Portfolio revalidation skipped: ${(err as Error).message}`)
  }
}

export const revalidateAfterChange: CollectionAfterChangeHook = ({ doc, req }) => {
  if (!req.context.disableRevalidate) revalidatePortfolio(req.payload.logger)
  return doc
}

export const revalidateAfterDelete: CollectionAfterDeleteHook = ({ doc, req }) => {
  if (!req.context.disableRevalidate) revalidatePortfolio(req.payload.logger)
  return doc
}

export const revalidateGlobalAfterChange: GlobalAfterChangeHook = ({ doc, req }) => {
  if (!req.context.disableRevalidate) revalidatePortfolio(req.payload.logger)
  return doc
}
