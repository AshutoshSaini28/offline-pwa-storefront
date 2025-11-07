import { openDB } from 'idb'

export const initDB = async () => {
  return openDB('storefront-db', 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains('cart')) {
        db.createObjectStore('cart', { keyPath: 'id' })
      }
      if (!db.objectStoreNames.contains('queue')) {
        db.createObjectStore('queue', { autoIncrement: true })
      }
    },
  })
}

export const addToCartDB = async (item) => {
  const db = await initDB()
  await db.put('cart', item)
}

export const getCartDB = async () => {
  const db = await initDB()
  return await db.getAll('cart')
}

export const removeFromCartDB = async (id) => {
  const db = await initDB()
  await db.delete('cart', id)
}

export const addToQueueDB = async (action) => {
  const db = await initDB()
  await db.add('queue', action)
}

export const getQueueDB = async () => {
  const db = await initDB()
  return await db.getAll('queue')
}

export const clearQueueDB = async () => {
  const db = await initDB()
  const tx = db.transaction('queue', 'readwrite')
  tx.store.clear()
  await tx.done
}
