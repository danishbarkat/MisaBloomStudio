import { useEffect, useState } from 'react'

export function useObjectUrls(blobs) {
  const [urls, setUrls] = useState([])

  useEffect(() => {
    const list = blobs || []
    if (list.length === 0) {
      setUrls([])
      return
    }
    const objectUrls = list.map((blob) => URL.createObjectURL(blob))
    setUrls(objectUrls)
    return () => {
      objectUrls.forEach((url) => URL.revokeObjectURL(url))
    }
  }, [blobs])

  return urls
}
