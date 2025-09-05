import { AuditIcon } from "@components/icons/Audit";
import { cn } from "@lib/utils";
import Image from "next/image";

export const mockDevelopment = {
  auditLine: [
    {
      title: 'Если вы хотите увеличить эффективность бизнеса',
      icon: <Image
        className={cn(
          'w-full',
          'object-cover',
        )}
        src='/images/audit/audit1.webp'
        alt=''
        width='48'
        height='48'
      />,
    },
    {
      title: 'Если вы хотите увеличить эффективность ИТ',
      icon: <Image
        className={cn(
          'w-full',
          'object-cover',
        )}
        src='/images/audit/audit2.webp'
        alt=''
        width='48'
        height='48'
      />,
    },
    {
      title: 'Если планируете увеличить штата, открыть дополнительные офисы',
      icon: <Image
        className={cn(
          'w-full',
          'object-cover',
        )}
        src='/images/audit/audit3.webp'
        alt=''
        width='48'
        height='48'
      />,
    },
    {
      title: 'Если необходим взгляд со стороны по построению ИТ-окружения',
      icon: <Image
        className={cn(
          'w-full',
          'object-cover',
        )}
        src='/images/audit/audit4.webp'
        alt=''
        width='48'
        height='48'
      />,
    },
    {
      title: 'Если хотите увеличить скорость работы информационных систем',
      icon: <Image
        className={cn(
          'w-full',
          'object-cover',
        )}
        src='/images/audit/audit5.webp'
        alt=''
        width='48'
        height='48'
      />,
    },
  ]
}
