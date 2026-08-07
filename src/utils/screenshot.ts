let _canvas: HTMLCanvasElement | null = null
let _ctx: CanvasRenderingContext2D | null = null

async function fastGetSvgAsString(svg: SVGElement) {
	const clone = svg.cloneNode(true) as SVGGraphicsElement

	svg.setAttribute('width', +svg.getAttribute('width')! + '')
	svg.setAttribute('height', +svg.getAttribute('height')! + '')

	const imgs = Array.from(clone.querySelectorAll('image')) as SVGImageElement[]

	for (const img of imgs) {
		const src = img.getAttribute('xlink:href')
		if (src) {
			if (!src.startsWith('data:')) {
				const blob = await (await fetch(src)).blob()
				const base64 = await new Promise<string>((resolve, reject) => {
					const reader = new FileReader()
					reader.onload = () => resolve(reader.result as string)
					reader.onerror = () => reject(reader.error)
					reader.readAsDataURL(blob)
				})
				img.setAttribute('xlink:href', base64)
			}
		}
	}

	const out = new XMLSerializer()
		.serializeToString(clone)
		.replaceAll('&#10;      ', '')
		.replaceAll(/((\s|")[0-9]*\.[0-9]{2})([0-9]*)(\b|"|\))/g, '$1')

	return out
}

async function getCanvasWithSvg(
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
				// Should not happen as we initialized above
				resolve(null)
				return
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
	const canvas = await getCanvasWithSvg(svgString, options.width, options.height)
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
	const canvas = await getCanvasWithSvg(svgString, options.width, options.height)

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
