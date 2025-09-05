import { ArrowIcon } from "@components/icons/Arrow"
import { mockServices } from "./mock"
import { cn } from "@lib/utils"


export const Advantages = () => {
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
            Ключевые преимущества
          </h2>
          <p
            className={cn(
              'text-[17px] text-secondary text-center',
              'tracking-[1px]',
              'max-[680px]:text-[14px]',
            )}
          >
            Мы предоставляем широкий спект услуг
          </p>
        </div>

        <ul
          className={cn(
            'flex justify-center',
            'flex-wrap gap-[24px]',
            'max-[1000px]:gap-[16px]',
            'max-[1000px]:items-center',
          )}
        >
          {
            services.map((elem, i) => {
              return (
                <li
                  className={cn(
                    'flex',
                    'w-[calc(50%-12px)]',
                    'max-[1000px]:w-full',
                    'max-[1000px]:max-w-[600px]',
                    
                  )}
                  key={'advantages_' + i}
                >
                  <div
                    className={cn(
                      'flex justify-between',
                      'p-[40px]',
                      'rounded-[32px]',
                      'bg-surface-primary',
                      'duration-[0.4s]',
                      'hover:shadow-[var(--box-shadow-surface)]',
                      'hover:bg-surface-primary-hover',
                      'max-[680px]:p-[20px_30px]',
                      'max-[680px]:rounded-[20px]',
                    )}
                  >
                    <div>
                      <h3
                        className={cn(
                          'mb-[12px] text-[24px] font-medium',
                          'tracking-[1px]',
                          'max-[680px]:text-[18px]',
                        )}
                      >
                        { elem.title }
                      </h3>
                      <p className={cn(
                        'text-secondary',
                        'tracking-[0.7px]',
                        'max-[680px]:text-[12px]',
                      )}>
                        { elem.content }
                      </p>
                    </div>
                    <div className={cn(
                      'ml-[24px]',
                      'max-sm:ml-[12px]',
                    )}>
                      <div className={cn(
                        'w-[72px] h-[72px]',
                        'max-[680px]:w-[50px] h-[50px]',
                      )}>
                        { elem.icon }
                      </div>
                    </div>
                  </div>
                </li>
              )
            })
          }
        </ul>
      </div>
    </section>    
  )
}
