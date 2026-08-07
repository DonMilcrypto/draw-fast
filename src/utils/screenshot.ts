let _canvas: HTMLCanvasElement | null = null
let _ctx: CanvasRenderingContext2D | null = null

async function drawSvgToCanvas(
	svgString: string,
	width: number,
	height: number
): Promise<HTMLCanvasElement | null> {
	const svgUrl = URL.createObjectURL(new Blob([svgString], { type: 'image/svg+xml' }))

	if (!_canvas) {
		_canvas = document.createElement('canvas')
		_ctx = _canvas?.getContext('2d')!
		_ctx.imageSmoothingEnabled = true
		_ctx.imageSmoothingQuality = 'high'
	}

	return new Promise<HTMLCanvasElement | null>((resolve) => {
		const image = new Image()
		image.crossOrigin = 'anonymous'

		image.onload = async () => {
			if (!_canvas || !_ctx) {
				throw new Error('Canvas not initialized for fast screenshotting')
			}
			const canvas = _canvas
			const ctx = _ctx

			if (canvas.width !== width || canvas.height !== height) {
				canvas.width = width
				canvas.height = height
			}

			ctx.drawImage(image, 0, 0, width, height)
			URL.revokeObjectURL(svgUrl)
			resolve(canvas)
		}

		image.onerror = () => {
			URL.revokeObjectURL(svgUrl)
			resolve(null)
		}

		image.src = svgUrl
	})
}

export async function fastGetSvgAsDataUrl(
	svgString: string,
	options: {
		type: 'png' | 'jpeg' | 'webp'
		quality: number
		width: number
		height: number
	}
) {
	const canvas = await drawSvgToCanvas(svgString, options.width, options.height)

	if (!canvas) return null

	return canvas.toDataURL('image/' + options.type, options.quality)
}

export async function fastGetSvgAsImage(
	svgString: string,
	options: {
		type: 'png' | 'jpeg' | 'webp'
		quality: number
		width: number
		height: number
	}
) {
	const canvas = await drawSvgToCanvas(svgString, options.width, options.height)

	if (!canvas) return null

	const blobPromise = new Promise<Blob | null>((resolve) =>
		canvas.toBlob(
			(blob) => {
				if (!blob) {
					resolve(null)
				}
				resolve(blob)
			},
			'image/' + options.type,
			options.quality
		)
	)

	return blobPromise
}
