/**
 * Central registry for interactive 3D learning objects.
 * Decouples raycasting / gaze / controller detection from specific meshes,
 * making it straightforward to add new objects or plug in WebXR later.
 */

class InteractionRegistryClass {
  constructor() {
    /** @type {Map<string, { id: string, metadata: object, getObject3D: () => any }>} */
    this.entries = new Map()
  }

  register(id, metadata, getObject3D) {
    if (!id) return
    this.entries.set(id, { id, metadata, getObject3D })
  }

  unregister(id) {
    this.entries.delete(id)
  }

  get(id) {
    return this.entries.get(id) ?? null
  }

  getAll() {
    return Array.from(this.entries.values())
  }

  getMetadata(id) {
    return this.entries.get(id)?.metadata ?? null
  }

  getInteractableMeshes() {
    const meshes = []
    for (const entry of this.entries.values()) {
      const obj = entry.getObject3D?.()
      if (!obj) continue
      obj.traverse((child) => {
        if (child.isMesh && child.userData?.learningId) {
          meshes.push(child)
        }
      })
    }
    return meshes
  }
}

export const interactionRegistry = new InteractionRegistryClass()
