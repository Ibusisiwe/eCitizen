import Image from 'next/image'
import icon from '@/public/images/icons/logo.png'
 
export default function EcitizenIcon() {
  return (
    <Image
      src={ icon }
      width={500}
      height={500}
      alt="eC"
      fetchPriority="high" 
      loading="eager"
    />
  )
}