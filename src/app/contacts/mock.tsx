import { SendEmailIcon } from "@components/icons/SendEmail";

export const mockContacts = {
  contacts: [
    {
      title: '+ 7 (925) 105-29-07',
      content: <>
        Прямой городской номер <br />
        в Москве
      </>,
      link: '#',
      linkContent: 'Позвонить',
      icon: <SendEmailIcon />,
    },
    {
      title: 'info@system-rm.ru',
      content: <>
        Опишите задачу, и мы подберем  <br />
        решение для вас
      </>,
      link: '#',
      linkContent: 'Оставить заявку',
      icon: <SendEmailIcon />,
    },
  ],
  requisite: [
    {
      title: 'ОГРН',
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
    {
      title: 'Почтовый адрес',
      content: '127473, г. Москва, ул. Селезневская, д.11А, стр.2, пом. III, ком. № 1, офис № 02',
    },
  ]
}
