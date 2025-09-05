import { cn } from "@lib/utils"
import { mockExpierience } from './mock'


export const Certificates = () => {
  const expierience = mockExpierience.expierience;

  return (
    <section className={cn(
      'mb-[60px]',
      'bg-[linear-gradient(180deg,var(--color-surface-secondary)_0,var(--color-surface-primary)_100%)]',
    )}>
      <div className={cn(
        'px-[30px] pb-[80px]',
        'bg-[url(/images/light-house.png)] bg-no-repeat bg-size-[297px_430px] bg-position-[90%_calc(100%+30px)]',
        'max-[1700px]:bg-position-[calc(100%+140px)_calc(100%+30px)]',
        'max-[680px]:bg-size-[97px_130px]',
        'max-[680px]:bg-none',
      )}>       
        <div className={cn(
          'max-w-[900px]',
          'm-auto',
        )}>
          <div className={cn(
            'max-w-[600px]',
            'mx-auto mb-[72px]',
            'text-center',
            'max-[680px]:mb-[20px]',
          )}>
            <h2 className={cn(
              'mb-[5px]',
              'text-[32px]',
              'font-medium',
              'tracking-[1.5px]',
              'max-[680px]:text-[20px]',
            )}>
              Компетенции и сертификаты
            </h2>

            <p className={cn(
              'text-[18px]',
              'text-secondary',
              'tracking-[1px]',
              'max-[680px]:text-[14px]',
            )}>
              Сертификаты и статусы
            </p>
          </div>
          <ul className={cn(
            'grid grid-cols-4',
            'gap-[16px]',
            'max-[1100px]:grid-cols-2',
          )}>
            {
              expierience.map((elem, i) => {
                return (
                  <li
                    className={cn(
                      'bg-surface-primary',
                      'p-[20px]',
                      'rounded-[24px]',
                      'shadow-[0px_0px_30px_8px_var(--color-surface-shadow)]',
                  )}
                    key={'expierience_' + i}
                  >
                    <div>
                      { elem.icon }
                    </div>
                    <h4 className={cn(
                      'mb-[16px]',
                      'tracking-[2px]',
                      'text-[40px] font-bold',
                      'max-[680px]:text-[26px]',
                    )}>
                      { elem.title }
                    </h4>
                    <p className={cn(
                      'text-secondary text-[14px] tracking-[0.7px]',
                      'max-[680px]:text-[12px]',
                    )}>
                      { elem.content }
                    </p>
                  </li>
                )
              })
            }
          </ul>
        </div>
      </div>
      <div className={cn(
        'relative',
        'w-full overflow-hidden',
        'h-[20px] mt-[-20px]',
      )}>
        <div className="wave2"></div>
      </div>
    </section>
  )
}
