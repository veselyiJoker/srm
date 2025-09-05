import { CertificateIcon } from "@components/icons/Certificate";
import { ExpertIcon } from "@components/icons/Expert";
import { StatusIcon } from "@components/icons/Status";


export const mockServices = {
  services: [
    {
      title: 'Морская экспертиза',
      content: 'Глубокие знания специфики морской отрасли и требований безопасности',
      icon: <ExpertIcon />,
    },
    {
      title: 'Статус ИТ-компании',
      content: <>
        Внесены в реестр российских организаций,
        осуществляющих деятельность в области информационных технологий
      </>,
      icon: <StatusIcon />,
    },
    {
      title: 'Свидетельства на ПО',
      content: 'Разработанное программное обеспечение зарегистрировано в Роспатенте',
      icon: <CertificateIcon />,
    },
  ]
}
