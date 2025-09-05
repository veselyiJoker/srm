import { cn } from "@lib/utils";
import { mockContacts } from "./mock";
import Link from "next/link";
import { Contacts } from "@containers/contacts";


export default function ContactsPage() {
  const requisite = mockContacts.requisite;

  return (
    <main className={cn('page')}>
      <section className={cn(
        'px-[20px]',
      )}>
        <div className={cn(
          'w-full max-w-[1155px]',
          'm-auto',
          'pt-[105px]',
          'mb-[68px]',
          'max-sm:mb-[50px]',
        )}>
          <div className={cn('mb-[24px]')}>
            <ul className={cn(
              'flex',
              'text-[14px]',
              'text-secondary',
            )}>
              <li className={cn(
                'text-primary',
              )}>
                <Link href={'/'}>
                  Главная
                </Link>
                <span className={cn(
                  'mx-2'
                )}>
                  /
                </span>
              </li>
              <li>
                <Link href={'#'}>
                  Контакты
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h1 className={cn(
              'text-[50px] font-bold',
              'leading-[100%]',
              'tracking-[1.5px]',
              'max-[680px]:text-[36px]',
            )}>
              Реквизиты
            </h1>
          </div>
        </div>

        <div className={cn(
          'w-full max-w-[1155px]',
          'mx-auto mb-[50px]',
        )}>
          <h2 className={cn(
            'text-primary text-[32px] font-bold text-center',
            'mb-[32px]',
            'max-sm:text-[20px]',
            'tracking-[1px]',
          )}>
            ООО «Системы реагирования и мониторинга»
          </h2>
          <ul className={cn(
            'px-[10px]',
            'text-[15px] text-primary font-medium',
            'tracking-[0.7px]',
            '[&>li]:mb-[16px]',
            '[&>li]:py-[16px]',
            '[&>li]:border-b-[1px] [&>li]:border-surface-primary',
            'max-sm:text-[14px]',
          )}>
            {
              requisite.map((elem, i) => {
                return (
                  <li
                    className={
                      cn('flex justify-between')
                    }
                    key={'requisite_' + i}
                  >
                    <span className={cn(
                      'mr-[20px]',
                      'text-secondary',
                    )}>
                      { elem.title }
                    </span>
                    <span className={cn(
                      'text-end',
                    )}>
                      { elem.content }
                    </span>
                  </li>
                )
              })
            }
          </ul>
        </div>
      </section>
      
      <Contacts />
    </main>
  );
}