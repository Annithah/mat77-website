import { useEffect, useState } from 'react'

export default function Photo({ src, alt, className }) {
  const [current, setCurrent] = useState(src)

  useEffect(() => {
    setCurrent(src)
  }, [src])

  return (
    <img
      src={current}
      alt={alt}
      className={className}
      onError={() => {
        if (current !== '/photos/meeting.jpg') setCurrent('/photos/meeting.jpg')
      }}
    />
  )
}
