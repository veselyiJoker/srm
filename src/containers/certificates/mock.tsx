import { CertificateIcon } from "@components/icons/Certificate";
import { OneC } from "@components/icons/OneC";
import { SoftwareIcon } from "@components/icons/Software";
import Image from "next/image";

export const mockExpierience = {
  expierience: [
    {
      title: 'ПО',
      content: 'Свидетельство о регистрации ПО №2024612345',
      icon: <SoftwareIcon />
    },
    {
      title: 'IT',
      content: 'Статус ИТ-компании в реестре Минцифры РФ',
      icon: <CertificateIcon />
    },
    {
      title: '1С',
      content: 'Cертификат 1С:Золотой партнер',
      icon: <OneC />
    },
    {
      title: 'ISO',
      content: 'Сертификат соответствия ISO 9001:2015',
      icon: <Image
        src='/images/law.png'
        alt=''
        width='48'
        height='48'
      />
    },
  ]
}
