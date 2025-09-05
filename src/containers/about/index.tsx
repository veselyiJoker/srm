import { cn } from "@lib/utils"
import Image from "next/image"


export const About = () => {
  return (
    <section className={cn(
      'px-[20px] mb-[72px]',
      'max-[1100px]:mb-[60px]',
      'max-[680px]:mb-[30px]',
      'max-[680px]:text-[12px]',
    )}>
      <div className={cn(
        'max-w-[1155px]',
        'grid grid-cols-2',
        'mx-auto',
        'tracking-[0.5px]',
        'max-[1100px]:grid-cols-1',
      )}>

        <div className={cn(
          'row-start-1 col-start-2',
          'flex items-end',
          'pl-[40px] pb-[20px]',
          'border-l-[3px] border-surface-accent',
          'max-[1100px]:row-auto max-[1100px]:col-auto',
          'max-[1100px]:justify-center max-[1100px]:items-center',
          'max-[1100px]:p-0 max-[1100px]:mb-[53px]',
          'max-[1100px]:border-l-[0px]',
          'max-[680px]:mb-[40px]',
        )}>
          <h2 className={cn(
            'max-w-[520px]',
            'text-[32px] font-medium',
            'tracking-[1px]',
            'max-[1100px]:relative',
            'max-[1100px]:after:content-[""]',
            'max-[1100px]:after:absolute',
            'max-[1100px]:after:w-[50%]',
            'max-[1100px]:after:h-[3px]',
            'max-[1100px]:after:left-[25%]',
            'max-[1100px]:after:bottom-[-19px]',
            'max-[1100px]:after:bg-surface-accent',
            'max-[680px]:text-[20px]',
          )}>
            О компании System RM
          </h2>
        </div>

        <div className={cn(
          'row-start-1 row-span-3',
          'flex items-start justify-end',
          'max-[1100px]:row-auto max-[1100px]:col-auto',
          'max-[1100px]:justify-center',
        )}>
          <div className={cn(
            'pr-[40px]',
            'max-[1100px]:p-0 max-[1100px]:mb-[30px]',
            'max-[1100px]:border-none',
          )}>
            <div className={cn(
              'max-w-[479px] max-h-[400px]',
              'rounded-[32px]',
              'overflow-hidden',
              'max-[1100px]:w-[80vw] max-[1100px]:max-w-[479px] max-[1100px]:max-h-[320px]',
            )}>
              <Image
                className={cn(
                  'object-cover',
                )}
                src='/images/about.webp'
                alt=''
                width='479'
                height='400'
              />
            </div>
          </div>
        </div>

        <div className={cn(
          'row-start-2 col-start-2',
          'pl-[40px]',
          'max-w-[520px]',
          'border-l-[3px] border-surface-accent',
          'leading-[170%]',
          'max-[1100px]:row-auto max-[1100px]:col-auto',
          'max-[1100px]:w-full max-[1100px]:max-w-[80vw]',
          'max-[1100px]:m-auto max-[1100px]:p-[0_25px]',
          'max-[1100px]:border-l-[0px]',
          'max-[1100px]:pl-[25px]',
          'max-[680px]:p-0',
        )}>
          <div className={cn(
            'text-secondary',
            'mb-[16px]',
            'max-[1100px]:max-w-[480px]',
            'max-[1100px]:mx-auto',
            'max-[1100px]:mx-auto',
            'max-[1100px]:pl-[50px]',
            'max-[1100px]:border-l-[3px]',
            'max-[1100px]:border-surface-accent',
            'max-[680px]:pl-[30px]',
          )}>
            <p className={cn('mb-[20px]')}>
              ООО «Система РМ» — ведущая ИТ-компания, основанная в 2015 году,
              специализирующаяся на разработке и внедрении инновационных решений для
              автоматизации морского транспорта и управления флотом.
            </p>
            <p>
              Наша миссия — повышение эффективности и безопасности эксплуатации 
              морского флота через внедрение передовых информационных технологий и 
              автоматизированных систем управления.
            </p>
          </div>
        </div>

        <div className={cn(
          'col-start-2',
          'mt-[10px] pl-[42px]',
          'text-secondary leading-[180%]',
          'max-[1100px]:row-auto max-[1100px]:col-auto',
          'max-[1100px]:max-w-[460px]',
          'max-[1100px]:mx-auto',
          'max-[680px]:pl-[50px]',
        )}>
          <ul className={cn(
            '[&>li]:relative',
            '[&>li]:before:absolute [&>li]:before:left-[-52px]',
            '[&>li]:before:flex [&>li]:before:justify-center [&>li]:before:items-center',
            '[&>li]:before:w-[25px] [&>li]:before:h-[25px]',
            '[&>li]:before:text-[#fff] [&>li]:before:text-[10px]',
            '[&>li]:before:bg-surface-accent',
            '[&>li]:before:rounded-full',
            'max-[680px]:[&>li]:before:left-[-43px]',
          )}>
            <li className={cn(
              'flex items-center',
              'mb-[16px]',
              'before:content-["✔"]',
            )}>
              <div>
                <h3 className={cn(
                  'min-w-[130px]',
                  'text-primary font-medium'
                )}>
                  Инновации
                </h3>
                <p>
                  Разрабатываем передовые решения для морской отрасли
                </p>
              </div>
            </li>
            <li className={cn(
              'flex items-center',
              'mb-[16px]',
              'before:content-["✔"]',
            )}>
              <div>
                <h3 className={cn(
                  'min-w-[130px]',
                  'text-primary font-medium'
                )}>
                  Надежность
                </h3>
                <p>
                  Обеспечиваем стабильную работу критически важных систем
                </p>
              </div>
            </li>
            <li className={cn(
              'flex items-center',
              'mb-[16px]',
              'before:content-["✔"]',
            )}>
              <div>
                <h3 className={cn(
                  'min-w-[130px]',
                  'text-primary font-medium'
                )}>
                  Экспертиза
                </h3>
                <p>
                  Глубокое понимание специфики морского бизнеса
                </p>
              </div>
            </li>

          </ul>
        </div>
      </div>
    </section>
  )
}
