import { cn } from "@lib/utils";
import { Home } from "@containers/home";
import { mockDevelopment } from "./mock";
import Image from "next/image";
import { Contacts } from "@containers/contacts";


export default function DevelopmentPage() {
  const auditLine = mockDevelopment.auditLine;

  return (
    <main className={cn('page')}>
      <Home
        breadcrumbs={[
          {
            title: 'Главная',
            link: '/',
          },
          {
            title: 'Аудит, аутсорсинг, аутстаффинг',
            link: '#',
          }
        ]}
        title={
          <>
            Аудит, аутсорсинг, <br />
            аутстаффинг
          </>
        }
        content={
          <>
            Наши специалисты могут закрыть задачи от <br />
            аудита до аутсорсинга и аустаффинга для 
            вашей организации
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
          'mb-[72px]',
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
                src='/images/audit.webp'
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
              Аудит 1С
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
                '[&>li]:before:content-["✔"]',
                '[&>li]:before:absolute [&>li]:before:left-[-45px] [&>li]:before:top-[1px]',
                '[&>li]:before:flex [&>li]:before:justify-center [&>li]:before:items-center',
                '[&>li]:before:w-[25px] [&>li]:before:h-[25px]',
                '[&>li]:before:text-[#fff] [&>li]:before:text-[12px]',
                '[&>li]:before:bg-surface-accent',
                '[&>li]:before:rounded-full',
              )}>
                <li className={cn(
                )}>
                  Мы проводим аудит ИТ-систем 1С по всей России.
                </li>
                <li className={cn(
                )}>
                  Проанализируем ПО. Рассмотрим бизнес-процессы: от занесения первичных документов в базу до получения данных целевыми пользователями.
                </li>
                <li className={cn(
                )}>
                  По результату аудита дадим оценку текущего состояния инфраструктуры. При желании реализуем необходимые изменения.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className={cn(
          'max-w-[1190px]',
          'mx-auto mb-[32px]',
          'max-md:mb-0',
        )}>
          <div className={cn(
            'mb-[60px]',
            'max-sm:mb-[32px]',
          )}>
            <h2 className={cn(
              'text-[22px] text-primary text-center font-medium',
              'max-sm:text-[20px]'
            )}>
              Вам желателен аудит ИТ системы, если:
            </h2>
          </div>
          <ul className={cn('flex justify-center flex-wrap gap-[15px]')}>
            {
              auditLine.map((elem, i) => {
                return (
                  <li
                    className={cn(
                      'w-[220px]',
                      'mb-[30px]',
                      'max-sm:w-[140px]',
                    )}
                    key={'development_audit_' + i}
                  >
                    <div className={cn(
                      'flex justify-center items-center',
                      'w-[160px] h-[160px]',
                      'm-auto',
                      'rounded-full',
                      'mb-[30px]',
                      'bg-surface-primary',
                      'max-md:w-[130px] max-md:h-[130px]',
                    )}>
                      <div className={cn(
                        'w-[48px] h-[48px]',
                      )}>
                        { elem.icon }
                      </div>
                    </div>
                    <p className={cn(
                      'text-secondary text-[15px] text-center',
                      'max-md:text-[14px]',
                    )}>
                      { elem.title }
                    </p>
                  </li>
                )
              })
            }
          </ul>
        </section>

        <section className={cn(
          'grid grid-cols-2 items-center',
          'mb-[72px]',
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
                src='/images/outsourcing.webp'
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
              Аутсорсинг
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
              <p className={cn('mb-[20px]')}>
                Мы знаем, как легко можно решить ряд задачи по:
              </p>
              <ul className={cn(
                'ml-[45px]',
                '[&>li]:relative',
                '[&>li]:mb-[32px]',
                '[&>li>b]:text-primary [&>li>b]:font-medium',
                '[&>li]:before:content-["✔"]',
                '[&>li]:before:absolute [&>li]:before:left-[-45px] [&>li]:before:top-[1px]',
                '[&>li]:before:flex [&>li]:before:justify-center [&>li]:before:items-center',
                '[&>li]:before:w-[25px] [&>li]:before:h-[25px]',
                '[&>li]:before:text-[#fff] [&>li]:before:text-[12px]',
                '[&>li]:before:bg-surface-accent',
                '[&>li]:before:rounded-full',
              )}>
                <li className={cn(
                )}>
                  Необходимости выплачивать заработную плату
                </li>
                <li className={cn(
                )}>
                  Премии
                </li>
                <li className={cn(
                )}>
                  Пособий по временной нетрудоспособности
                </li>
                <li className={cn(
                )}>
                  Отпускным и различного рода компенсационным выплатам
                </li>
              </ul>
              <p>
                Сейчас в России идет резкий спрос на подобные услуги
              </p>
            </div>
          </div>
        </section>

        <section className={cn(
          'grid grid-cols-2 items-center',
          'mb-[72px]',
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
                src='/images/outstaffing.webp'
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
              Аутстаффинг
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
              <p className={cn('mb-[20px]')}>
                Относительно новый вид сотрудничества с высококвалифицированными сотрудниками.
                Сотрудники в нашем штате могут на договорных условиях выполнять работы заказчика
              </p>
              <p className={cn('mb-[20px]')}>
                Вам подойдет такой вид сотрудничества, если:
              </p>
              <ul className={cn(
                'ml-[45px]',
                '[&>li]:relative',
                '[&>li]:mb-[32px]',
                '[&>li>b]:text-primary [&>li>b]:font-medium',
                '[&>li]:before:content-["✔"]',
                '[&>li]:before:absolute [&>li]:before:left-[-45px] [&>li]:before:top-[1px]',
                '[&>li]:before:flex [&>li]:before:justify-center [&>li]:before:items-center',
                '[&>li]:before:w-[25px] [&>li]:before:h-[25px]',
                '[&>li]:before:text-[#fff] [&>li]:before:text-[12px]',
                '[&>li]:before:bg-surface-accent',
                '[&>li]:before:rounded-full',
              )}>
                <li className={cn(
                )}>
                  Если планируете снижение издержек по кадровому администрировани
                </li>
                <li className={cn(
                )}>
                  Если хотите избежать всевозможных проблем с набором
                </li>
                <li className={cn(
                )}>
                  Если хотите избежать проблем при замене, декретных отпусках, ежегодных отпусках
                </li>
                <li className={cn(
                )}>
                  Если хотите снизить расходы на привлечение и удержание персонала, управление расходами
                </li>
                <li className={cn(
                )}>
                  Если хотите максимальной концентрации на основной деятельности
                </li>
                <li className={cn(
                )}>
                  Если у вас проектная работа
                </li>
              </ul>
              <p>
                Такие рутинные работы как: кадровый учёт, расчёт заработной платы – все мы берем на себя
              </p>
            </div>
          </div>
        </section>
      </section>
      <Contacts />
    </main>
  );
}