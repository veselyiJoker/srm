import { EmailIcon } from "@components/icons/Email";
import { PhoneIcon } from "@components/icons/Phone";
import { VkIcon } from "@components/icons/Vk";


export const mockFooter = {
  social: [
    {
      icon: <VkIcon />,
      link: '#',
    },
    {
      icon: <VkIcon />,
      link: '#',
    },
    {
      icon: <VkIcon />,
      link: '#',
    },
    {
      icon: <VkIcon />,
      link: '#',
    },
  ],
  info: [
    {
      title: 'info@system-rm.ru',
      icon: <EmailIcon />,
    },
    {
      title: '7 (925) 105-29-07',
      icon: <PhoneIcon />,
    },
    {
      title: <>
        199155, Санкт-Петербург, ул. Морская, д. 25, офис 301
      </>,
      icon: <EmailIcon />,
    },
    {
      title: 'Пн-Пт: 9:00-18:00',
      icon: <PhoneIcon />,
    }
  ],
  navigation: [
    {
      title: 'О компании',
      link: '/',
    },
    {
      title: 'Аудит, аутсорсинг, аутстафинг',
      link: '/development',
    },
    {
      title: 'Собствнные разработки',
      link: '/services',
    },
    {
      title: 'Сопровождение и разработка',
      link: '/development-1c',
    },
    {
      title: 'Контакты',
      link: '/contacts',
    },
  ],
  monitoring: [
    {
      title: 'Онлайн мониторинг позиций судов',
      link: '/services',
    },
    {
      title: 'Мониторинг погодных условий',
      link: '/services',
    },
    {
      title: 'Мониторинг работы авиации',
      link: '/services',
    },
  ],
  accounting: [
    {
      title: 'Учёт бункеровок, расхода и остатка ГСМ',
      link: '/services',
    },
    {
      title: 'Учёт движения персонала',
      link: '/services',
    },
    {
      title: 'Учёт движения ТМЦ Календарно',
      link: '/services',
    },
    {
      title: 'Учёт закупок и снабжения судов',
      link: '/services',
    },
    {
      title: 'Учёт коммерческой эксплуатации судов',
      link: '/services',
    },
    {
      title: 'Учёт времени использования оборудования',
      link: '/services',
    },
  ],  
  other: [
    {
      title: 'Ведение карточек судов и др. объектов',
      link: '/services',
    },
    {
      title: 'Автоматическая загрузка сводок и статусов объектов',
      link: '/services',
    },
    {
      title: 'Формирование графиков движения судов',
      link: '/services',
    },
    {
      title: 'HSE события и информирование',
      link: '/services',
    },
    {
      title: 'Автоматизация оперативной отчетности',
      link: '/services',
    },
    {
      title: 'Календарно-сетевое планирование',
      link: '/services',
    },
  ],
  requisite: [
    {
      title: '© 2025 system-rm.',
      content: 'All rights reserved',
    },
    {
      title: 'ОРГН',
      content: '1207700248095',
    },
    {
      title: 'ИНН',
      content: '7727448045',
    },
    {
      title: 'КПП',
      content: '770701001',
    },
  ]
}