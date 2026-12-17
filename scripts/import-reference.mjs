import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { load } from "cheerio";
import sanitize from "sanitize-html";
import sharp from "sharp";

const origin = "https://kishorkumarbeheraurology.com";
const cache = path.join(tmpdir(), "urology-reference-cache");
const update = process.argv.includes("--refresh");
const photoPrefix = "/reference-media/";
const assets = new Map();
const missingPages = [];
const missingMedia = [];
const bookingPaths = new Set(["/contact-us/"]);
const routeAliases = {
	"/robotic-kidney-cancer-surgery-in-bhubaneswar/":
		"/robotic-surgery/robotic-kidney-cancer-surgery-in-bhubaneswar/",
	"/robotic-bladder-cancer-surgery-in-bhubaneswar/":
		"/robotic-surgery/robotic-bladder-cancer-surgery-in-bhubaneswar/",
};
const bannerPaths = [
	"/wp-content/uploads/2026/08/Distinguished-Uro-Oncologist-Robotic-Surgeon-Certified-Post-Doctoral-Fellowship.jpg",
	"/wp-content/uploads/2026/07/Rahul-Pradhan-Homepage-Banner.webp",
];
const logoPath = "/wp-content/uploads/2026/01/Full_Logo_5_1-1.png.webp";

function hash(input) {
	return createHash("sha256").update(input).digest("hex").slice(0, 12);
}

async function get(url, maximum) {
	const filename = path.join(cache, hash(url));
	if (!update) {
		try {
			return await readFile(filename);
		} catch (error) {
			if (error.code !== "ENOENT") throw error;
		}
	}
	for (let i = 0; i < 3; i++) {
		try {
			const response = await fetch(url, {
				redirect: "error",
				signal: AbortSignal.timeout(25000),
			});
			if (!response.ok) throw new Error(`HTTP ${response.status}`);
			if (Number(response.headers.get("content-length")) > maximum)
				throw new Error("Response exceeds the size limit");
			const data = Buffer.from(await response.arrayBuffer());
			if (data.length > maximum)
				throw new Error("Response exceeds the size limit");
			await writeFile(filename, data);
			return data;
		} catch (error) {
			if (i === 2) throw error;
		}
	}
}

async function pool(items, worker, size = 5) {
	let position = 0;
	const output = new Array(items.length);
	await Promise.all(
		Array.from({ length: Math.min(size, items.length) }, async () => {
			while (position < items.length) {
				const i = position++;
				output[i] = await worker(items[i]);
			}
		}),
	);
	return output;
}

function knownUrl(source, base = origin) {
	try {
		const url = new URL(source, base);
		return ["http:", "https:"].includes(url.protocol) ? url : undefined;
	} catch {
		return undefined;
	}
}

function asset(source, priority = false) {
	const url = knownUrl(source);
	if (
		!source ||
		!url ||
		url.origin !== origin ||
		!url.pathname.startsWith("/wp-content/uploads/") ||
		!/\.(avif|webp|png|jpe?g|gif|svg)$/i.test(url.pathname)
	)
		return undefined;
	url.hash = "";
	url.search = "";
	const key = url.href;
	if (!assets.has(key)) {
		const stem = path
			.basename(url.pathname)
			.replace(/\.[^.]+$/, "")
			.toLowerCase()
			.replace(/[^a-z\d-]+/g, "-")
			.slice(0, 47);
		assets.set(key, {
			source: key,
			file: `${stem}-${hash(key)}.webp`,
			priority,
		});
	}
	return photoPrefix + assets.get(key).file;
}

function text(fragment, selector) {
	return fragment(selector).first().text().trim().replace(/\s+/g, " ");
}

function contentRoot($) {
	const main = $("#main-content").first();
	return main.length ? main : $("main").first();
}

const colours =
	/^#(?:[\da-f]{3,8})$|^rgba?\([\d.%,\s]+\)$|^(?:navy|blue|black|white|red|green|grey|gray|transparent)$/i;
const localImage = /^url\(['"]?\/reference-media\/[a-z\d-]+\.webp['"]?\)$/;
const cleanOptions = {
	allowedTags: [
		...sanitize.defaults.allowedTags,
		"img",
		"figure",
		"figcaption",
		"details",
		"summary",
		"time",
		"sub",
		"sup",
		"mark",
	],
	allowedAttributes: {
		"*": [
			"id",
			"class",
			"style",
			"aria-label",
			"aria-hidden",
			"data-ref-slot",
		],
		a: ["href", "title"],
		span: ["role"],
		img: [
			"src",
			"alt",
			"width",
			"height",
			"loading",
			"decoding",
			"fetchpriority",
		],
		table: ["summary"],
		th: ["colspan", "rowspan", "scope"],
		td: ["colspan", "rowspan"],
		time: ["datetime"],
	},
	allowedSchemes: ["http", "https", "tel", "mailto"],
	allowedStyles: {
		"*": {
			"text-align": [/^(left|right|center|justify)$/],
			color: [colours],
			"background-color": [colours],
			"background-image": [localImage],
			"font-weight": [/^(normal|bold|[1-9]00)$/],
			"text-decoration": [/^(underline|line-through)$/],
		},
	},
	nonTextTags: [
		"script",
		"style",
		"textarea",
		"option",
		"noscript",
		"svg",
		"iframe",
	],
};

function canonicalPath(value) {
	return value === "/" || value.endsWith("/") ? value : value + "/";
}

function normalizeLinks($, root, routes, current, ids) {
	root.find("a").each((_, anchor) => {
		const link = $(anchor);
		const href = link.attr("href")?.trim();
		link.removeAttr("target rel onclick");
		if (!href || href === "#" || href.startsWith("javascript:")) {
			link.removeAttr("href");
			return;
		}
		if (/^(tel:|mailto:)/i.test(href)) return;
		const url = knownUrl(href, origin + current);
		if (!url || url.origin !== origin) return;
		const image = asset(url.href);
		if (image) {
			link.attr("href", image);
			return;
		}
		const local = canonicalPath(url.pathname);
		const alias =
			routeAliases[local] ||
			(/^\/(?:blogs\/(?:author|category)|page)\//.test(local)
				? "/blogs/"
				: undefined);
		const target = alias || local;
		if (!routes.has(target)) {
			link.attr("href", url.href);
			return;
		}
		const fragment =
			alias ||
			!url.hash ||
			!ids.get(target)?.has(decodeURIComponent(url.hash.slice(1)))
				? ""
				: url.hash;
		link.attr("href", target + fragment);
	});
}

function rewriteImages($, root) {
	root.find("img").each((_, element) => {
		const img = $(element);
		const referenceSrc =
			img.attr("data-src") ||
			img.attr("data-lazy-src") ||
			img.attr("src");
		const local = asset(referenceSrc);
		if (!local) {
			img.remove();
			return;
		}
		img.attr({
			src: local,
			alt: img.attr("alt") || "",
			loading: "lazy",
			decoding: "async",
			fetchpriority: "low",
		});
		for (const name of [
			"srcset",
			"sizes",
			"data-srcset",
			"data-src",
			"data-lazy-src",
			"data-lazy-srcset",
			"style",
		])
			img.removeAttr(name);
	});
}

function toDetails($, root) {
	root.find(".et_pb_toggle").each((_, element) => {
		const toggle = $(element);
		const heading = toggle.children(".et_pb_toggle_title").first();
		const content = toggle.children(".et_pb_toggle_content").first();
		if (!heading.length || !content.length) return;
		const details = $("<details class='reference-disclosure'></details>");
		if (toggle.attr("id")) details.attr("id", toggle.attr("id"));
		details.append($("<summary></summary>").append(heading.contents()));
		details.append($("<div></div>").append(content.contents()));
		toggle.replaceWith(details);
	});
}

function normalizeHeadings($, root) {
	let previous = 1;
	let previousSource = 1;
	root.find("h1,h2,h3,h4,h5,h6").each((_, element) => {
		const level = Number(element.name.slice(1));
		const adjusted =
			level === previousSource ? previous : Math.min(level, previous + 1);
		if (adjusted !== level) {
			$(element).addClass(`reference-heading-h${level}`);
			element.name = `h${adjusted}`;
		}
		previousSource = level;
		previous = adjusted;
	});
}

function labelImageLinks($, root) {
	root.find("a[href]").each((_, element) => {
		const link = $(element);
		if (
			link.text().trim() ||
			link.attr("aria-label") ||
			link
				.find("img")
				.toArray()
				.some((img) => $(img).attr("alt")?.trim())
		)
			return;
		const href = link.attr("href");
		const context = link
			.closest(".et_pb_blurb,.et_pb_column")
			.find("h2,h3,h4,h5,summary")
			.first()
			.text()
			.trim();
		const destination = knownUrl(href);
		const isVideo =
			destination &&
			/instagram\.com|youtube(?:-nocookie)?\.com|vimeo\.com/i.test(
				destination.hostname,
			);
		const action = isVideo
			? "Watch video"
			: href.startsWith(photoPrefix)
				? "View image"
				: "Open link";
		const fallback =
			destination?.origin === origin
				? destination.pathname
						.split("/")
						.filter(Boolean)
						.at(-1)
						?.replaceAll("-", " ")
				: destination?.hostname;
		link.attr(
			"aria-label",
			context || fallback ? `${action}: ${context || fallback}` : action,
		);
	});
}

function restoreBackgrounds($, root, stylesheet) {
	const declarations = new Map();
	for (const rule of stylesheet.matchAll(/([^{}]+)\{([^{}]+)\}/g)) {
		for (const selector of rule[1].split(",")) {
			const target = selector
				.trim()
				.match(
					/^\.(et_pb_(?:section|row|column)_\d+)(?:\.et_pb_(?:section|row|column))?$/,
				);
			if (!target || declarations.has(target[1])) continue;
			const colour = rule[2]
				.match(/(?:^|;)\s*background-color\s*:\s*([^;!]+)/)?.[1]
				?.trim();
			const image = rule[2].match(
				/(?:^|;)\s*background-image\s*:[^;]*?url\(["']?([^"')]+)["']?\)/,
			)?.[1];
			const src = image ? asset(image) : undefined;
			const props = [];
			if (colour && colours.test(colour))
				props.push("background-color:" + colour);
			if (src) props.push("background-image:url(" + src + ")");
			if (props.length) declarations.set(target[1], props.join(";"));
		}
	}
	root.find(".et_pb_section,.et_pb_row,.et_pb_column").each((_, element) => {
		const node = $(element);
		const groups = (node.attr("class") || "").split(/\s+/);
		const style = groups
			.map((group) => declarations.get(group))
			.find(Boolean);
		if (style)
			node.attr(
				"style",
				[node.attr("style"), style].filter(Boolean).join(";"),
			);
	});
}

function extract(pathname, $, routes, ids, deferredStyles) {
	const root = contentRoot($);
	const inlineStyles = $("style")
		.map((_, element) => $(element).html())
		.get()
		.join("\n");
	restoreBackgrounds($, root, inlineStyles + "\n" + deferredStyles);
	const gallery =
		pathname === "/gallery/"
			? root
					.find("img")
					.toArray()
					.map((element) => {
						const img = $(element);
						const src = asset(
							img.attr("data-src") || img.attr("src"),
						);
						return (
							src && {
								src,
								alt:
									img.attr("alt") ||
									"Photograph from Dr. Kishore Kumar Behera’s clinic gallery",
							}
						);
					})
					.filter(Boolean)
			: [];
	if (gallery.length) root.find(".et_pb_image,.et_pb_gallery").remove();

	const docTitle = text($, "title");
	const description = $("meta[name='description']").attr("content") || "";
	const share = asset($("meta[property='og:image']").attr("content"));
	const titles = root.find("h1");
	titles.slice(1).each((_, heading) => {
		const node = $(heading);
		node.replaceWith($("<h2></h2>").append(node.contents()));
	});
	const headings = {
		"/contact-us/": "Contact Us",
		"/robotic-surgery/": "Robotic Surgery",
		"/gallery/": "Gallery",
		"/blogs/": "Blogs",
	};
	const heading =
		titles.first().text().trim() ||
		headings[pathname] ||
		docTitle.split(/[|–—]/)[0].trim();

	// Carry the content and layout classes across. Implement interactive WordPress modules in React.
	root.find(
		"script,style,template,noscript,nav,#sidebar,.et_post_meta_wrapper .et_pb_image_container,.et_pb_fullwidth_slider,.et_pb_code .grecaptcha-badge",
	).remove();
	root.find("iframe").each((_, element) => {
		const iframe = $(element);
		const url = knownUrl(iframe.attr("src"));
		if (
			url?.hostname === "www.google.com" &&
			url.pathname === "/maps/embed"
		)
			iframe.replaceWith("<div data-ref-slot='map'></div>");
		else if (
			url &&
			/^(www\.youtube(?:-nocookie)?\.com|www\.instagram\.com|player\.vimeo\.com)$/.test(
				url.hostname,
			)
		) {
			iframe.replaceWith($("<a>Open video</a>").attr("href", url.href));
		} else iframe.remove();
	});
	root.find(".et_pb_contact_form_container").each((index, element) => {
		$(element).replaceWith(
			`<div data-ref-slot="appointment-${index + 1}"></div>`,
		);
	});
	root.find(
		"form,button,input,textarea,select,.et_pb_preloader,.ti-controls,.ti-controls-line,.ti-warning",
	).remove();
	root.find(".ti-stars").each((_, element) => {
		const stars = $(element)
			.find("img")
			.toArray()
			.filter((image) => /star/i.test($(image).attr("alt") || "")).length;
		if (!stars || stars > 5) return;
		$(element).replaceWith(
			$("<span class='reference-review-stars' role='img'></span>")
				.attr("aria-label", `Rated ${stars} out of 5`)
				.append(
					$("<span aria-hidden='true'></span>").text(
						"★".repeat(stars) + "☆".repeat(5 - stars),
					),
				),
		);
	});
	if (
		bookingPaths.has(pathname) &&
		!root.find("[data-ref-slot^='appointment-']").length
	)
		root.prepend("<div data-ref-slot='appointment-1'></div>");
	if (
		bookingPaths.has(pathname) &&
		!root.find("[data-ref-slot='map']").length
	)
		root.append("<div data-ref-slot='map'></div>");
	toDetails($, root);
	normalizeLinks($, root, routes, pathname, ids);
	rewriteImages($, root);
	if (!root.find("h1").length) {
		const h1 = $("<h1 class='reference-route-heading'></h1>").text(heading);
		root.prepend(h1);
	}
	normalizeHeadings($, root);
	labelImageLinks($, root);
	const entry = {
		heading,
		title: docTitle.replace(
			/\s+[-–]\s+kishorkumarbeheraurology\.com$/i,
			"",
		),
		description,
		...(share && { share }),
		html: sanitize(root.html() || "", cleanOptions),
		...(gallery.length && { gallery }),
	};
	return entry;
}

await mkdir(cache, { recursive: true });
await mkdir("content", { recursive: true });
await mkdir("public/reference-media", { recursive: true });
const maps = await pool(
	["page-sitemap.xml", "post-sitemap.xml"],
	async (name) =>
		load((await get(`${origin}/${name}`, 1024 * 1024)).toString("utf8"), {
			xmlMode: true,
		}),
);
const paths = [
	...new Set(
		maps.flatMap(($) =>
			$("url > loc")
				.map((_, node) => {
					const url = knownUrl($(node).text().trim());
					return url?.origin === origin
						? canonicalPath(url.pathname)
						: null;
				})
				.get()
				.filter(Boolean),
		),
	),
];
if (paths.length < 40 || !paths.includes("/"))
	throw new Error(
		"The reference sitemap did not contain the expected public routes.",
	);

const documents = new Map(
	(
		await pool(paths, async (pathname) => {
			try {
				const html = await get(origin + pathname, 3 * 1024 * 1024);
				const $ = load(html.toString("utf8"));
				if (!contentRoot($).length)
					throw new Error("No article or page content region");
				return [pathname, $];
			} catch (error) {
				missingPages.push({ path: pathname, reason: error.message });
				return null;
			}
		})
	).filter(Boolean),
);
if (!documents.has("/"))
	throw new Error("Home page unavailable. The previous import is intact.");
if (missingPages.length)
	throw new Error(
		"The previous import is intact. Unavailable reference pages: " +
			JSON.stringify(missingPages),
	);

const ids = new Map(
	[...documents].map(([pathname, $]) => [
		pathname,
		new Set(
			contentRoot($)
				.find("[id]")
				.map((_, element) => $(element).attr("id"))
				.get(),
		),
	]),
);
const sourceHome = documents.get("/");
const logo = asset(logoPath, true);
const social =
	asset(sourceHome("meta[property='og:image']").attr("content")) ||
	asset(bannerPaths[1], true);
const faviconSource =
	sourceHome("link[rel='icon']").first().attr("href") || logoPath;
const faviconAsset = asset(faviconSource, true);
const notice = sourceHome("header")
	.text()
	.match(/This website is being reviewed and updated[^.]+\./)?.[0]
	?.trim();
const footerNote = sourceHome("footer")
	.text()
	.match(/Disclaimer:\s*Changes as per NMC guidelines in progress/i)?.[0];
const slides = bannerPaths.map((file, i) => ({
	src: asset(file, true),
	alt:
		i === 0
			? "Dr. Kishore Kumar Behera, uro-oncologist and robotic surgeon with a postdoctoral fellowship"
			: "Precision care for urology, uro-oncology, and robotic surgery with Dr. Kishore Kumar Behera",
}));
const knownRoutes = new Set(documents.keys());
const pages = Object.fromEntries(
	await pool([...documents], async ([pathname, $]) => {
		const design = $("link[href]")
			.toArray()
			.map((element) => knownUrl($(element).attr("href")))
			.find(
				(url) =>
					url?.origin === origin &&
					/^\/wp-content\/et-cache\/.*\/et-core-unified-.*deferred-.*\.css$/.test(
						url.pathname,
					),
			);
		let stylesheet = "";
		if (design) {
			try {
				stylesheet = (await get(design.href, 2 * 1024 * 1024)).toString(
					"utf8",
				);
			} catch {}
		}
		return [pathname, extract(pathname, $, knownRoutes, ids, stylesheet)];
	}),
);

const results = await pool(
	[...assets.values()],
	async (image) => {
		try {
			const data = await get(image.source, 25 * 1024 * 1024);
			const output = await sharp(data, { limitInputPixels: 50_000_000 })
				.rotate()
				.resize({
					width: image.priority ? 1680 : 1450,
					withoutEnlargement: true,
				})
				.webp({ quality: image.priority ? 88 : 80 })
				.toFile(path.join("public/reference-media", image.file));
			return [photoPrefix + image.file, [output.width, output.height]];
		} catch (error) {
			missingMedia.push({
				source: image.source,
				local: photoPrefix + image.file,
				reason: error.message,
			});
			return null;
		}
	},
	6,
);

const dimensions = Object.fromEntries(results.filter(Boolean));
async function responsiveMedia(src) {
	const size = dimensions[src];
	const variants = await Promise.all(
		[480, 800]
			.filter((width) => width < size[0])
			.map(async (width) => {
				const variant = src.replace(/\.webp$/, `-${width}.webp`);
				await sharp(path.join("public", src.slice(1)))
					.resize({ width })
					.webp({ quality: 80 })
					.toFile(path.join("public", variant.slice(1)));
				return { src: variant, width };
			}),
	);
	return [...variants, { src, width: size[0] }];
}
const responsiveSlides = await pool(
	slides.filter((slide) => dimensions[slide.src]),
	async (slide) => ({
		...slide,
		dimensions: dimensions[slide.src],
		variants: await responsiveMedia(slide.src),
	}),
);
const homeImages = [
	...new Set(
		[
			...pages["/"].html.matchAll(
				/<img\b[^>]*\bsrc="(\/reference-media\/[^"]+)"/g,
			),
		].map((match) => match[1]),
	),
].filter((src) => dimensions[src]?.[0] > 700);
const homeVariants = Object.fromEntries(
	await pool(homeImages, async (src) => [src, await responsiveMedia(src)]),
);
if (faviconAsset && dimensions[faviconAsset]) {
	const icon = path.join("public", faviconAsset.slice(1));
	await sharp(icon)
		.resize(64, 64, { fit: "contain", background: "#fff" })
		.png()
		.toFile("public/reference-media/favicon.png");
	await sharp(icon)
		.resize(180, 180, { fit: "contain", background: "#fff" })
		.png()
		.toFile("public/reference-media/dr-kishore-favicon.webp");
}

const escapedMissing = new Map(
	missingMedia.map((item) => [item.local, item.source]),
);
for (const [pathname, entry] of Object.entries(pages)) {
	for (const [local, remote] of escapedMissing)
		entry.html = entry.html.replaceAll(local, remote);
	entry.html = entry.html.replace(
		/<img\b([^>]*?)\bsrc="(\/reference-media\/[^"]+)"([^>]*)>/g,
		(tag, before, src, after) => {
			const size = dimensions[src];
			if (!size) return tag;
			const attributes = `${before}src="${src}"${after}`.replace(
				/\s(?:width|height)="[^"]*"/g,
				"",
			);
			const variants = pathname === "/" && homeVariants[src];
			const responsive = variants
				? ` srcset="${variants.map((image) => `${image.src} ${image.width}w`).join(", ")}" sizes="(max-width: 680px) 88vw, 32vw"`
				: "";
			return `<img${attributes}${responsive} width="${size[0]}" height="${size[1]}">`;
		},
	);
}
await writeFile(
	"content/reference.json",
	JSON.stringify(
		{
			notice,
			footerNote,
			logo,
			social,
			favicon: dimensions[faviconAsset]
				? photoPrefix + "dr-kishore-favicon.webp"
				: undefined,
			slides: responsiveSlides,
			dimensions,
			pages,
			missingPages,
			missingMedia,
		},
		null,
		2,
	) + "\n",
);
console.log(
	`Imported ${Object.keys(pages).length}/${paths.length} pages and ${Object.keys(dimensions).length} local images.`,
);
if (missingPages.length || missingMedia.length)
	console.log(JSON.stringify({ missingPages, missingMedia }, null, 2));
