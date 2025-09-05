import { cn } from "@lib/utils";
import { mockServices } from "./mock";
import { Home } from "@containers/home";
import Image from "next/image";
import { Contacts } from "@containers/contacts";


export default function ServicesPage() {
  const services = mockServices.services;

  return (
    <main className={cn('page')}>
      <Home
        breadcrumbs={[
          {
            title: 'Главная',
            link: '/',
          },
          {
            title: 'Собственные разработки',
            link: '#',
          }
        ]}
        title='Собственные разработки'
        content='
          Наша уникальная разработка — закрытие 95% задач в области мониторинга,
          контроля и управления над морскими перевозками.'
        button={{
          title: 'Написать нам',
          link: '#',
        }}
        isStatstics={ false }
        isCarousel={ false }
      />

      <section className={cn(
        'px-[20px]',
        'text-[15px]',
        'max-sm:text-[14px]',
      )}>
        <div className={cn(
          'w-full max-w-[1155px]',
          'mx-auto',
        )}>
          <h2 className={cn(
            'mb-[5px]',
            'text-primary text-center text-[32px] font-medium',
            'max-sm:text-[26px]',
          )}>
            Центр управления морским транспортом
          </h2>
          <p className={cn(
            'mb-[40px]',
            'text-[17px]',
            'text-secondary text-center',
          )}>
            Задачи, которые вы можете закрыть          
          </p>
          <div className={cn('mb-[100px]')}>
            <ul className={cn(
              'flex flex-wrap gap-[30px]',
              'justify-center',
              '[&>li]:p-[40px_20px]',
              '[&>li]:rounded-[32px]',
              '[&>li]:bg-surface-primary',
            )}>
              {
                services.map((elem,i) => {
                  return (
                    <li
                      className={cn(
                        'flex flex-col justify-center items-center',
                        'w-full max-w-[365px]',
                      )}
                      key={'services_' + i}
                    >
                      <div className={cn(
                        'w-[48px] h-[48px]',
                        'mb-[24px] mx-auto',
                        'rounded-full',
                        'overflow-hidden',
                      )}>
                        <Image
                          className={cn(
                            'w-full',
                            'object-cover',
                          )}
                          src={`/images/services/${ elem.src }`}
                          alt=''
                          width='48'
                          height='48'
                        />
                      </div>
                      <div>
                        <div className={cn('mb-[12px]')}>
                          <h3 className={cn(
                            'text-[18px]',
                            'font-medium text-center',
                            'max-sm:text-[20px]',
                          )}>
                            { elem.title }
                          </h3>
                        </div>
                      </div>
                    </li>
                  )
                })
              }
            </ul>
          </div>
        </div>
      </section>
      <Contacts />
    </main>
  );
}
