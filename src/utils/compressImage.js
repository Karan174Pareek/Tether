const TARGET_MAX_BYTES = 200 * 1024

function loadImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      URL.revokeObjectURL(url)
      resolve(img)
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('Could not read image file.'))
    }
    img.src = url
  })
}

function canvasToBlob(canvas, type, quality) {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), type, quality)
  })
}

export async function compressSnapImage(file) {
  if (!file || !file.type.startsWith('image/')) {
    throw new Error('Please pick a valid image file (JPG, PNG, or WebP).')
  }

  const img = await loadImage(file)
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')

  let maxDim = 960
  let quality = 0.78
  let blob = null

  for (let attempt = 0; attempt < 6; attempt += 1) {
    const scale = Math.min(1, maxDim / Math.max(img.width, img.height))
    canvas.width = Math.max(1, Math.round(img.width * scale))
    canvas.height = Math.max(1, Math.round(img.height * scale))
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height)

    blob = await canvasToBlob(canvas, 'image/jpeg', quality)
    if (blob && blob.size <= TARGET_MAX_BYTES) {
      return blob
    }

    if (quality > 0.45) {
      quality -= 0.12
    } else {
      maxDim = Math.round(maxDim * 0.78)
    }
  }

  if (!blob) throw new Error('Image compression failed.')
  return blob
}
