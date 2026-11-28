import { useEffect } from 'react'
import { THEME } from "theme";

type Props = {
  size?: 'small' | 'medium' | 'large'
}

export default function Loading({ size = 'large' }: Props) {
  const sizeConfig = {
    small: { iconSize: '20', iconStroke: '2' },
    medium: { iconSize: '40', iconStroke: '3' },
    large: { iconSize: '65', iconStroke: '4.5' },
  }
  const { iconSize, iconStroke } = sizeConfig[size]

  useEffect(() => {
    async function getLoader() {
      const { infinity } = await import('ldrs')
      infinity.register()
    }

    getLoader()
  }, [])

  return (
    <div className={size === 'small' ? '' : 'mt-2'}>
      <l-infinity
        color={THEME.primary[400]}
        size={iconSize}
        stroke={iconStroke}
        stroke-length="0.15"
        bg-opacity="0.1"
        speed="1.3"
      >
      </l-infinity>
    </div>
  )
}
