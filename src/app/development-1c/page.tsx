import { Contacts } from "@containers/contacts";
import { Home } from "@containers/home";
import { cn } from "@lib/utils";
import Image from "next/image";


export default function Development1C () {
  return (
    <main className={cn('page')}>
      <Home
        breadcrumbs={[
          {
            title: 'Главная',
            link: '/',
          },
          {
            title: 'Сопровождение и разработка на базе 1C',
            link: '#',
          }
        ]}
        title={
          <>
            Сопровождение и разработка
            на базе 1C
          </>
        }
        content={
          <>
            Опытные специалисты помогут от внедрения до
            сложных разработок на базе 1C
          </>
        }
        button={{
          title: 'Написать нам',
          link: '#',
        }}
        isStatstics={ false }
        isCarousel={ false }
      />
      <section className={cn(
        'max-w-[1210px]',
        'mx-auto mb-[40px] px-[20px]',
        'max-sm:text-[14px]',
        'max-sm:mb-[0px]',
      )}>
        <h2 className={cn(
          'mb-[32px]',
          'text-primary text-[40px] text-center font-medium',
          'max-sm:text-[26px]',
        )}>
          Наши услуги
        </h2>

        <section className={cn(
          'grid grid-cols-2 items-center',
          'mb-[60px]',
          'max-lg:grid-cols-1',
          'max-md:mb-0',
        )}>
          <div className={cn(
            'col-start-2 row-span-2',
            'w-full',
            'max-lg:row-auto max-lg:col-auto',
            'max-lg:mx-auto',
            'max-md:mb-0',
          )}>
            <div className={cn(
              'max-w-[566px] w-full h-[405px]',
              'mx-auto',
              'rounded-[32px]',
              'bg-surface-primary',
              'overflow-hidden',
              'max-lg:w-[min(80vw,566px)] max-lg:h-[min(60vw,405px)]',
            )}>
              <Image
                className={cn(
                  'w-full',
                  'object-cover',
                )}
                src='/images/contacts.webp'
                alt=''
                width='479'
                height='400'
              />
            </div>
          </div>
          <div className={cn(
            'row-start-1 col-start-1',
            'max-w-[566px]',
            'pt-[32px] px-[56px] mb-[32px]',
            'max-lg:row-auto max-lg:col-auto',
            'max-lg:mx-auto',
            'max-sm:px-[16px]',
          )}>
            <h2 className={cn(
              'text-primary text-[26px]',
              'max-sm:text-[20px] max-sm:text-[20px]',
            )}>
              Внедрение и установка 1C
            </h2>
          </div>
          <div className={cn(
            'row-start-2 col-start-1',
            'max-w-[566px]',
            'pb-[32px] px-[56px]',
            'max-lg:row-auto max-lg:col-auto',
            'max-lg:mx-auto',
            'max-sm:px-[16px]',
          )}>
            <div>
              <ul className={cn(
                'ml-[45px]',
                'text-secondary',  
                '[&>li]:relative',
                '[&>li]:mb-[32px]',
                '[&>li>b]:text-primary [&>li>b]:font-medium',
                '[&>li]:before:absolute [&>li]:before:left-[-45px] [&>li]:before:top-[1px]',
                '[&>li]:before:flex [&>li]:before:justify-center [&>li]:before:items-center',
                '[&>li]:before:w-[25px] [&>li]:before:h-[25px]',
                '[&>li]:before:text-[#fff] [&>li]:before:text-[12px]',
                '[&>li]:before:bg-surface-accent',
                '[&>li]:before:rounded-full',
              )}>
                <li className={cn(
                  'before:content-["1"]'
                )}>
                  <b>Полноценное внедрение 1C </b> — для новичков это может показаться сложной задачей
                  поскольку не каждый специалист знает o наличие подводных камней.
                  Поэтому, мы предлагаем подойти к автоматизации максимально ответственно и внимательно.
                </li>
                <li className={cn(
                  'before:content-["2"]'
                )}>
                  <b>Индивидуальный подход </b> — Если у Вас небольшое предприятие, возможно, подойдет типовая установка.
                  Но зачастую, у каждого бизнеса есть свои тонкости, которые мы обязательно учтем и 
                  предложим лучшее решение именно для Вас.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className={cn(
          'grid grid-cols-2 items-center',
          'mb-[60px]',
          'max-lg:grid-cols-1',
          'max-md:mb-0',
        )}>
          <div className={cn(
            'row-start-1 row-span-2',
            'w-full',
            'max-lg:row-auto max-lg:col-auto',
          )}>
            <div className={cn(
              'max-w-[566px] w-full h-[405px]',
              'mx-auto',
              'rounded-[32px]',
              'bg-surface-primary',
              'overflow-hidden',
              'max-lg:w-[min(80vw,566px)] max-lg:h-[min(60vw,405px)]',
            )}>
              <Image
                className={cn(
                  'w-full',
                  'object-cover',
                )}
                src='/images/about.webp'
                alt=''
                width='479'
                height='400'
              />
            </div>
          </div>
          <div className={cn(
            'row-start-1 col-start-2',
            'mb-[24px] pt-[32px] px-[56px]',
            'max-lg:row-auto max-lg:col-auto',
            'max-lg:mx-auto',
            'max-sm:px-[16px]',
          )}>
            <h2 className={cn(
              'text-primary text-[26px]',
              'max-sm:text-[20px]',
            )}>
              Доработка 1C
            </h2>
          </div>
          <div className={cn(
            'row-start-2 col-start-2',
            'max-w-[566px]',
            'pb-[32px] px-[56px]',
            'max-lg:row-auto max-lg:col-auto',
            'max-lg:mx-auto',
            'max-sm:px-[16px]',
          )}>
            <div className={cn(
              'text-secondary',
            )}>
              <ul className={cn(
                'ml-[45px]',
                '[&>li]:relative',
                '[&>li]:mb-[32px]',
                '[&>li>b]:text-primary [&>li>b]:font-medium',
                '[&>li]:before:absolute [&>li]:before:left-[-45px] [&>li]:before:top-[1px]',
                '[&>li]:before:flex [&>li]:before:justify-center [&>li]:before:items-center',
                '[&>li]:before:w-[25px] [&>li]:before:h-[25px]',
                '[&>li]:before:text-[#fff] [&>li]:before:text-[12px]',
                '[&>li]:before:bg-surface-accent',
                '[&>li]:before:rounded-full',
              )}>
                <li className={cn(
                  'before:content-["1"]'
                )}>
                  <b>Почему это важно </b>— 1C это архитектурное решение. Незначительные
                  ошибки в одних документах могут привести негативным последствиям в работе c базой.
                </li>
                <li className={cn(
                  'before:content-["2"]'
                )}>
                  <b>Что может стать причиной </b>— причиной подобных ошибок в 97% случаях являются
                  сами пользователи. К примеру, мы проводили аудит в организациях, в которых
                  числился отрицательный остаток на складах, хотя все документы были заведены верно.
                </li>
                <li className={cn(
                  'before:content-["3"]'
                )}>
                  <b>В результате </b>— небольшие доработки помогли организации настроить верные учетные данные.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className={cn(
          'grid grid-cols-2 items-center',
          'mb-[60px]',
          'max-lg:grid-cols-1',
          'max-md:mb-0',
        )}>
          <div className={cn(
            'col-start-2 row-span-2',
            'w-full',
            'max-lg:row-auto max-lg:col-auto',
            'max-lg:mx-auto',
            'max-sm:mb-0',
          )}>
            <div className={cn(
              'max-w-[566px] w-full h-[405px]',
              'mx-auto',
              'rounded-[32px]',
              'bg-surface-primary',
              'overflow-hidden',
              'max-lg:w-[min(80vw,566px)] max-lg:h-[min(60vw,405px)]',
            )}>
              <Image
                className={cn(
                  'w-full',
                  'object-cover',
                )}
                src='/images/outsourcing.webp'
                alt=''
                width='479'
                height='400'
              />
            </div>
          </div>
          <div className={cn(
            'row-start-1 col-start-1',
            'pt-[32px] px-[56px] mb-[24px]',
            'max-lg:row-auto max-lg:col-auto',
            'max-lg:mx-auto',
            'max-sm:px-[16px]',
          )}>
            <h2 className={cn(
              'text-primary text-[26px]',
              'max-sm:text-[20px]',
            )}>
              Консультации по 1С
            </h2>
          </div>
          <div className={cn(
            'row-start-2 col-start-1',
            'max-w-[566px]',
            'pb-[32px] px-[56px]',
            'max-lg:row-auto max-lg:col-auto',
            'max-lg:mx-auto',
            'max-sm:px-[16px]',
          )}>
            <div className={cn(
              'text-secondary',
            )}>
              <ul className={cn(
                'ml-[45px]',
                '[&>li]:relative',
                '[&>li]:mb-[32px]',
                '[&>li>b]:text-primary [&>li>b]:font-medium',
                '[&>li]:before:absolute [&>li]:before:left-[-45px] [&>li]:before:top-[1px]',
                '[&>li]:before:flex [&>li]:before:justify-center [&>li]:before:items-center',
                '[&>li]:before:w-[25px] [&>li]:before:h-[25px]',
                '[&>li]:before:text-[#fff] [&>li]:before:text-[12px]',
                '[&>li]:before:bg-surface-accent',
                '[&>li]:before:rounded-full',
              )}>
                <li className={cn(
                  'before:content-["1"]'
                )}>
                  <b>Наш подход </b>— мы как никто, знаем что каждый бизнес уникален. Мы готовы реализовать любые доработки именно под Ваши задачи
                </li>
                <li className={cn(
                  'before:content-["2"]'
                )}>
                  <b>Что мы предлогаем </b>— после выявления потребности мы сами напишем техническое задание, предложим оптимальные варианты, согласуем, совместно установим сроки выполнения.
                </li>
                <li className={cn(
                  'before:content-["3"]'
                )}>
                  <b>Что требуется от вас </b>— вам останется только принять работу и наслаждаться :)
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className={cn(
          'grid grid-cols-2 items-center',
          'mb-[60px]',
          'max-lg:grid-cols-1',
          'max-md:mb-0',
        )}>
          <div className={cn(
            'row-start-1 row-span-2',
            'w-full',
            'max-lg:row-auto max-lg:col-auto',
          )}>
            <div className={cn(
              'max-w-[566px] w-full h-[405px]',
              'mx-auto',
              'rounded-[32px]',
              'bg-surface-primary',
              'overflow-hidden',
              'max-lg:w-[min(80vw,566px)] max-lg:h-[min(60vw,405px)]',
            )}>
            <Image
                className={cn(
                  'w-full',
                  'object-cover',
                )}
                src='/images/1c-service.webp'
                alt=''
                width='479'
                height='400'
              />
            </div>
          </div>
          <div className={cn(
            'row-start-1 col-start-2',
            'mb-[24px] pt-[32px] px-[56px]',
            'max-lg:row-auto max-lg:col-auto',
            'max-lg:mx-auto',
            'max-sm:px-[16px]',
          )}>
            <h2 className={cn(
              'text-primary text-[26px]',
              'max-sm:text-[20px]',
            )}>
              Сопровождение 1С
            </h2>
          </div>
          <div className={cn(
            'row-start-2 col-start-2',
            'max-w-[566px]',
            'pb-[32px] px-[56px]',
            'max-lg:row-auto max-lg:col-auto',
            'max-lg:mx-auto',
            'max-sm:px-[16px]',
          )}>
            <div className={cn(
              'text-secondary',
            )}>
              <ul className={cn(
                'ml-[45px]',
                '[&>li]:relative',
                '[&>li]:mb-[32px]',
                '[&>li>b]:text-primary [&>li>b]:font-medium',
                '[&>li]:before:absolute [&>li]:before:left-[-45px] [&>li]:before:top-[1px]',
                '[&>li]:before:flex [&>li]:before:justify-center [&>li]:before:items-center',
                '[&>li]:before:w-[25px] [&>li]:before:h-[25px]',
                '[&>li]:before:text-[#fff] [&>li]:before:text-[12px]',
                '[&>li]:before:bg-surface-accent',
                '[&>li]:before:rounded-full',
              )}>
                <li className={cn(
                  'before:content-["1"]'
                )}>
                  <b>Зачем это нужно </b>— каждое архитектурное решение необходимо
                  обновлять в конфигурации, выполнять мелкие доработки 
                  и консультировать в процессе работы.
                </li>
                <li className={cn(
                  'before:content-["2"]'
                )}>
                  <b>Что мы предлагаем </b>— мы можем взять на себя данные задачи,
                  чтобы у вас было время растить и развивать свой бизнес.
                </li>
                <li className={cn(
                  'before:content-["3"]'
                )}>
                  <b>В результате </b>— небольшие доработки помогли организации настроить верные учетные данные.
                </li>
              </ul>
            </div>
          </div>
        </section>

      </section>
      <Contacts />
    </main>
  );
}



