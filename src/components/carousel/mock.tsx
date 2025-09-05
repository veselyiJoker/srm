import { WebIcon } from "@components/icons/Web";
import { cn } from "@lib/utils";
import Image from "next/image";

export const mockCarousel = {
  carousel: [
    {
      icon: <Image
        className={cn(
          'w-full',
          'object-cover',
        )}
        src={`/images/services/services-1.webp`}
        alt=''
        width='24'
        height='24'
      />,
      content: 'Онлайн мониторинг',
    },
    {
      icon: <Image
        className={cn(
          'w-full',
          'object-cover',
        )}
        src={`/images/services/services-2.webp`}
        alt=''
        width='24'
        height='24'
      />,
      content: 'Формирование графиков судов',
    },
    {
      icon: <Image
        className={cn(
          'w-full',
          'object-cover',
        )}
        src={`/images/services/services-3.webp`}
        alt=''
        width='24'
        height='24'
      />,
      content: 'Учет ГСМ',
    },
    {
      icon: <Image
        className={cn(
          'w-full',
          'object-cover',
        )}
        src={`/images/services/services-4.webp`}
        alt=''
        width='24'
        height='24'
      />,
      content: 'Мониторинг погодных условий',
    },
    {
      icon: <Image
        className={cn(
          'w-full',
          'object-cover',
        )}
        src={`/images/services/services-5.webp`}
        alt=''
        width='24'
        height='24'
      />,
      content: 'Учет ТМЦ',
    },
    {
      icon: <Image
        className={cn(
          'w-full',
          'object-cover',
        )}
        src={`/images/services/services-6.webp`}
        alt=''
        width='24'
        height='24'
      />,
      content: 'Учет персонала',
    },
    {
      icon: <Image
        className={cn(
          'w-full',
          'object-cover',
        )}
        src={`/images/services/services-7.webp`}
        alt=''
        width='24'
        height='24'
      />,
      content: 'Ведение карточек объектов',
    },
    {
      icon: <Image
        className={cn(
          'w-full',
          'object-cover',
        )}
        src={`/images/services/services-8.webp`}
        alt=''
        width='24'
        height='24'
      />,
      content: 'Автоматическая загрузка сводок и статусов',
    },
    {
      icon: <Image
        className={cn(
          'w-full',
          'object-cover',
        )}
        src={`/images/services/services-9.webp`}
        alt=''
        width='24'
        height='24'
      />,
      content: 'HSE события и информирование',
    },
    {
      icon: <Image
        className={cn(
          'w-full',
          'object-cover',
        )}
        src={`/images/services/services-10.webp`}
        alt=''
        width='24'
        height='24'
      />,
      content: 'Автоматизация оперативной отчетности',
    },
    {
      icon: <Image
        className={cn(
          'w-full',
          'object-cover',
        )}
        src={`/images/services/services-11.webp`}
        alt=''
        width='24'
        height='24'
      />,
      content: 'Учет закупок и снабжения судов',
    },
    {
      icon: <Image
        className={cn(
          'w-full',
          'object-cover',
        )}
        src={`/images/services/services-12.webp`}
        alt=''
        width='24'
        height='24'
      />,
      content: 'Календарно-сетевое планирование',
    },
  ]
}
