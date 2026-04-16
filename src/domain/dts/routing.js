export function createRoutingEntry(data) {
  if (!data.docId || !data.action) throw new Error('Routing entry requires docId and action')
  return { ...data }
}

export function entriesFor(routing = [], docId) {
  return routing.filter(r => r.docId === docId)
}
