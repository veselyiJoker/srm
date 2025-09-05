import { cn } from "@lib/utils"
import { mockServices } from "./mock"


export const Services = () => {
  const services = mockServices.services;

  return (
    <section className={cn(
      'px-[30px] mb-[105px]',
      'max-[680px]:mb-[40px]',
    )}>
      <div className={cn(
        'max-w-[1155px]',
        'mx-auto',
      )}>
        <div className={cn(
          'mb-[32px]',
        )}>
          <h2
            className={cn(
              'text-[32px] text-center',
              'font-medium',
              'mb-[5px]',
              'tracking-[1.5px]',
              'max-[680px]:text-[20px]',
            )}
          >
            Услуги и решения
          </h2>
          <p className={cn(
            'text-[17px] text-secondary text-center',
            'tracking-[1px]',
            'max-[680px]:text-[14px]',
          )}>
            Поддержка и развитие
          </p>
        </div>
        <div className={cn(
          'flex gap-[24px] flex-wrap'
        )}>
          <div
            className={cn(
              'relative',
              'max-w-[570px] w-[calc(50%-12px)]',
              'p-[40px] pb-[210px]',
              'rounded-[32px]',
              'bg-surface-primary',
              `bg-[url(/images/c1-servers.webp)]`,
              'bg-contain bg-no-repeat',  
              'bg-position-[bottom] bg-size-[80%]',
              'max-[680px]:pb-[100px]',
              'max-[1100px]:w-full',
              'max-[1100px]:mx-auto',
            )}
          >
            <div className={cn(
              'mb-[32px]',
              'text-[14px] text-primary'
            )}>
              <h3 className={cn(
                'mb-[20px]',
                'text-[28px] font-medium',
                'tracking-[1px]',
                'leading-[130%]',
                'max-[680px]:text-[18px]',
              )}>
                Разработка и поддержка <br />
                ПО на базе 1С
              </h3>
              <p className={cn(
                'text-[15px]',
                'text-secondary',
                'tracking-[0.6px]',
                'max-[680px]:text-[12px]',
              )}>
                Создание специализированных решений
                для управления флотом
              </p>
            </div>
            <ul className={cn(
              'pl-[52px]',
              'tracking-[0.5px]',
              '[&>li]:mb-[24px]',
              '[&>li]:relative',
              '[&>li]:before:absolute [&>li]:before:left-[-52px]',
              '[&>li]:before:flex [&>li]:before:justify-center [&>li]:before:items-center',
              '[&>li]:before:w-[25px] [&>li]:before:h-[25px]',
              '[&>li]:before:text-[#fff] [&>li]:before:text-[10px]',
              '[&>li]:before:bg-surface-accent',
              '[&>li]:before:rounded-full',
              'max-[680px]:text-[12px]',
              'max-[680px]:pl-[40px]',
              'max-[680px]:[&>li]:before:top-[-4px]',
              'max-[680px]:[&>li]:before:left-[-40px]',
            )}>
              {
                [
                  {
                    content: 'Учет судов и экипажей',
                  },
                  {
                    content: 'Планирование рейсов',
                  },
                  {
                    content: 'Управление ресурсами',
                  },
                  {
                    content: 'Отчетность',
                  },
                ].map((elem, i) => {
                  return (
                    <li
                      className={cn(
                        `before:content-["✔"]`,
                      )}
                      key={'services_1_list_item_' + i}
                    >
                      <p>
                        { elem.content }
                      </p>
                    </li>
                  )
                })
              }
            </ul>
          </div>
          <div
            className={cn(
              'relative',
              'max-w-[570px] w-[calc(50%-12px)]',
              'p-[40px] pb-[210px]',
              'rounded-[32px]',
              'bg-surface-primary',
              `bg-[url(/images/structure.webp)]`,
              'bg-contain bg-no-repeat',
              'bg-position-[bottom] bg-size-[80%]',
              'max-[1100px]:w-full',
              'max-[1100px]:mx-auto',
              'max-[680px]:pb-[100px]',
            )}
          >
            <div className={cn(
              'mb-[32px]',
              'text-[14px] text-primary'
            )}>
              <h3 className={cn(
                'mb-[20px]',
                'text-[28px] font-medium',
                'tracking-[1px]',
                'leading-[130%]',
                'max-[680px]:text-[18px]',
              )}>
                Поддержка <br />
                ИТ-инфраструктуры
              </h3>
              <p className={cn(
                'text-[15px]',
                'text-secondary',
                'tracking-[0.6px]',
                'max-[680px]:text-[12px]',
              )}>
                Комплексное обслуживание серверного оборудования,
                сетей и систем хранения данных
              </p>
            </div>
            <ul className={cn(
              'pl-[52px]',
              'tracking-[0.5px]',
              '[&>li]:mb-[24px]',
              '[&>li]:relative',
              '[&>li]:before:absolute [&>li]:before:left-[-52px]',
              '[&>li]:before:flex [&>li]:before:justify-center [&>li]:before:items-center',
              '[&>li]:before:w-[25px] [&>li]:before:h-[25px]',
              '[&>li]:before:text-[#fff] [&>li]:before:text-[10px]',
              '[&>li]:before:bg-surface-accent',
              '[&>li]:before:rounded-full',
              'max-[680px]:text-[12px]',
              'max-[680px]:pl-[40px]',
              'max-[680px]:[&>li]:before:top-[-4px]',
              'max-[680px]:[&>li]:before:left-[-40px]',
            )}>
              {
                [
                  {
                    content: 'Мониторинг 24/7',
                  },
                  {
                    content: 'Резервное копирование',
                  },
                  {
                    content: 'Техническая поддержка',
                  },
                  {
                    content: 'Обновление ПО',
                  },
                ].map((elem, i) => {
                  return (
                    <li
                      className={cn(
                        `before:content-["✔"]`,
                      )}
                      key={'services_2_list_item_' + i}
                    >
                      <p>
                        { elem.content }
                      </p>
                    </li>
                  )
                })
              }
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
