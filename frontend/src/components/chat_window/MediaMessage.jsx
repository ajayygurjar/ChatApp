import Icon from '../ui/Icon'

// Renders an uploaded file inside a message bubble: image, video or document.
// `mine` styles the file card for the gradient bubble; `time` is the formatted send time.
const MediaMessage = ({ fileUrl, fileType, fileName, mine = false, time }) => {
    if (!fileUrl) return null

    if (fileType?.startsWith('image/')) {
        return (
            <a href={fileUrl} target="_blank" rel="noreferrer" className="relative block overflow-hidden rounded-xl">
                <img
                    src={fileUrl}
                    alt={fileName}
                    loading="lazy"
                    className="block max-h-64 w-auto min-w-40 max-w-full object-cover"
                />
                <span className="absolute bottom-1.5 right-1.5 rounded-full bg-black/55 px-2 py-0.5 text-[10.5px] font-medium text-white backdrop-blur">
                    {time}
                </span>
            </a>
        )
    }

    if (fileType?.startsWith('video/')) {
        return (
            <div className="w-72 max-w-full">
                <video controls preload="metadata" aria-label={fileName} className="block max-h-64 w-full rounded-xl bg-black">
                    <source src={fileUrl} type={fileType} />
                </video>
                <div className={`flex items-center justify-between gap-3 px-2 pb-0.5 pt-1.5 text-xs font-medium ${mine ? 'text-white' : 'text-ink-2'}`}>
                    <span className="truncate">{fileName}</span>
                    <span className="shrink-0">{time}</span>
                </div>
            </div>
        )
    }

    return (
        <div>
            <a
                href={fileUrl}
                target="_blank"
                rel="noreferrer"
                className={`flex min-w-[220px] items-center gap-3 rounded-xl p-1.5 pr-3 transition ${mine ? 'bg-white/15 hover:bg-white/25' : 'bg-surface-2 hover:bg-line/70'}`}
            >
                <span className={`grid size-11 shrink-0 place-items-center rounded-lg ${mine ? 'bg-white/20' : 'bg-danger/10 text-danger'}`}>
                    <Icon name="file" />
                </span>
                <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13.5px] font-semibold">{fileName}</span>
                    <span className={`block text-xs ${mine ? 'text-white' : 'text-ink-2'}`}>
                        {fileType === 'application/pdf' ? 'PDF document' : 'File'}
                    </span>
                </span>
                <Icon name="download" className="size-4 opacity-70" />
            </a>
            <p className={`mt-0.5 px-1 text-right text-[11px] ${mine ? 'text-white' : 'text-ink-2'}`}>{time}</p>
        </div>
    )
}

export default MediaMessage
