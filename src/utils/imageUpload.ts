export async function fileToCompressedDataUrl(
  file: File,
  maxDimension = 1400,
  quality = 0.82
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Could not read the selected image file.'))
    reader.onload = () => {
      const rawDataUrl = reader.result as string
      if (file.type === 'image/svg+xml') {
        resolve(rawDataUrl)
        return
      }

      const img = new Image()
      img.onerror = () => resolve(rawDataUrl)
      img.onload = () => {
        let { width, height } = img
        if (width <= maxDimension && height <= maxDimension && file.size < 450_000) {
          resolve(rawDataUrl)
          return
        }

        if (width > height && width > maxDimension) {
          height = Math.round((height * maxDimension) / width)
          width = maxDimension
        } else if (height >= width && height > maxDimension) {
          width = Math.round((width * maxDimension) / height)
          height = maxDimension
        }

        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          resolve(rawDataUrl)
          return
        }
        ctx.drawImage(img, 0, 0, width, height)
        try {
          const compressed = canvas.toDataURL('image/jpeg', quality)
          resolve(compressed)
        } catch {
          resolve(rawDataUrl)
        }
      }
      img.src = rawDataUrl
    }
    reader.readAsDataURL(file)
  })
}
