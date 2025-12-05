import { Media } from '../types'

interface MediaGridProps {
  media: Media[]
}

export default function MediaGrid({ media }: MediaGridProps) {
  if (media.length === 1) {
    return (
      <div className="w-full">
        <img
          src={media[0].url}
          alt={media[0].alt || ''}
          className="w-full h-auto rounded-2xl object-cover"
        />
      </div>
    )
  }

  if (media.length === 2) {
    return (
      <div className="grid grid-cols-2 gap-1">
        {media.map((item) => (
          <img
            key={item.id}
            src={item.url}
            alt={item.alt || ''}
            className="w-full h-[300px] object-cover rounded-2xl"
          />
        ))}
      </div>
    )
  }

  if (media.length === 3) {
    return (
      <div className="grid grid-cols-2 gap-1">
        <img
          src={media[0].url}
          alt={media[0].alt || ''}
          className="row-span-2 w-full h-full object-cover rounded-2xl"
        />
        <img
          src={media[1].url}
          alt={media[1].alt || ''}
          className="w-full h-[148px] object-cover rounded-2xl"
        />
        <img
          src={media[2].url}
          alt={media[2].alt || ''}
          className="w-full h-[148px] object-cover rounded-2xl"
        />
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-1">
      <img
        src={media[0].url}
        alt={media[0].alt || ''}
        className="row-span-2 w-full h-full object-cover rounded-2xl"
      />
      <img
        src={media[1].url}
        alt={media[1].alt || ''}
        className="w-full h-[148px] object-cover rounded-2xl"
      />
      <div className="relative">
        <img
          src={media[2].url}
          alt={media[2].alt || ''}
          className="w-full h-[148px] object-cover rounded-2xl"
        />
        {media.length > 4 && (
          <div className="absolute inset-0 bg-black/50 rounded-2xl flex items-center justify-center">
            <span className="text-white text-2xl font-bold">+{media.length - 4}</span>
          </div>
        )}
      </div>
    </div>
  )
}

