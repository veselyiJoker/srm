import { ClockIcon } from "@components/icons/Clock"
import { EmailIcon } from "@components/icons/Email"
import { LocationIcon } from "@components/icons/Location"
import { PhoneIcon } from "@components/icons/Phone"
import { cn } from "@lib/utils"

export const Contacts = () => {
  return (
    <section
      className={cn(
        'mb-[48px]',
        'text-[15px]',
        'max-sm:text-[14px]',
      )}
    >
      <div className={cn(
        'max-w-[1195px]',
        'm-auto',
        'px-[20px]',
      )}>
        <div className={cn(
          'p-[72px] mb-[20px]',
          'rounded-[40px]',
          'bg-surface-primary',
          'max-[680px]:p-[30px_20px]',
          'max-[680px]:rounded-[20px]',
        )}>
          <div className={cn(
            'grid grid-cols-2',
            'max-[1000px]:grid-cols-1',
          )}>
            <div>
              <div>
                <h2 className={cn(
                  'mb-[40px]',
                  'text-[40px] font-medium',
                  'leading-[110%]',
                  'tracking-[1.5px]',
                  'max-[680px]:text-[20px]',
                  'max-[680px]:text-center',
                )}>
                  Контакты
                </h2>
                <ul className={cn(
                  '[&>li]:mb-[24px]',
                  '[&>li>div>h3]:text-[16px]',
                  '[&>li>div>h3]:font-medium',
                  '[&>li>div>h3]:mb-[8px]',
                  '[&>li>div>p]:text-[14px]',
                  '[&>li>div>p]:text-secondary',
                  'max-[680px]:[&>li>div>h3]:text-[15px]',
                  'max-[680px]:[&>li>div>p]:text-[12px]',
                )}>
                  <li className="flex items-start">
                    <div className={cn(
                      'mr-[24px]',
                      'max-[680px]:mr-12px',
                    )}>
                      <LocationIcon />
                    </div>
                    <div>
                      <h3>
                        Адрес
                      </h3>
                      <p>
                        199155, Санкт-Петербург, ул. Морская, д. 25, офис 301
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="mr-[24px]">
                      <PhoneIcon />
                    </div>
                    <div>
                      <h3>
                        Телефон
                      </h3>
                      <p>
                        +7 (812) 123-45-67
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="mr-[24px]">
                      <EmailIcon />
                    </div>
                    <div>
                      <h3>
                       Email
                      </h3>
                      <p>
                        info@system-rm.ru
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="mr-[24px]">
                      <ClockIcon />
                    </div>
                    <div>
                      <h3>
                        Режим работы
                      </h3>
                      <p>
                        Пн-Пт: 9:00-18:00
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div>
              <form
                className={cn(
                  'mt-[16px]',
                )}
                id="contactsForm"
              >
                <div
                  className={cn(
                    'flex items-center',
                    'mb-[20px]',
                    'rounded-[12px]',
                    'bg-surface-secondary',
                  )}
                >
                  <label
                    className={cn(
                      'px-[20px]',
                      'mr-[-70px]',
                    )}
                    htmlFor="name"
                  >
                    Имя
                  </label>
                  <input
                    className={cn(
                      'grow',
                      'p-[10px_20px]',
                      'pl-[70px]',
                      'outline-none',
                    )}
                    type="text"
                    id="name"
                    name="name"
                    required={true}
                  />
                </div>
                <div className={cn(
                  'flex items-center',
                  'mb-[20px]',
                  'rounded-[12px]',
                  'bg-surface-secondary',
                )}>
                  <label
                    className={cn(
                      'px-[20px]',
                      'mr-[-78px]',
                    )}
                    htmlFor="email"
                  >
                    Email
                  </label>
                  <input
                    className={cn(
                      'grow',
                      'p-[10px_20px]',
                      'pl-[78px]',
                      'outline-none',
                    )}
                    type="email"
                    id="email"
                    name="email"
                    required={true}
                  />
                </div>
                <div className={cn(
                  'flex items-center',
                  'mb-[20px]',
                  'rounded-[12px]',
                  'bg-surface-secondary',
                )}>
                  <label
                    className={cn(
                      'px-[20px]',
                      'mr-[-102px]',
                    )}
                    htmlFor="phone"
                  >
                    Телефон
                  </label>
                  <input
                    className={cn(
                      'grow',
                      'p-[10px_20px]',
                      'pl-[102px]',
                      'outline-none',
                    )}
                    type="tel"
                    id="phone"
                    name="phone"
                  />
                </div>
                <div className={cn(
                  'flex flex-col',
                  'mb-[30px]',
                  'rounded-[12px]',
                  'bg-surface-secondary',
                )}>
                  <textarea
                    className={cn(
                      'grow',
                      'min-h-[180px] max-h-[300px]',
                      'p-[20px]',
                      'outline-none',
                    )}
                    placeholder="Сообщение"
                    id="message"
                    name="message"
                    rows={4}
                    required={true}
                  >
                  </textarea>
                </div>
                <button
                  className={cn(
                    'w-full',
                    'p-[14px_20px]',
                    'rounded-[12px]',
                    'bg-surface-accent',
                    'text-[#fff] font-medium',
                    'tracking-[0.7px]',
                    'max-[680px]:text-[13px]',
                  )}
                  type="submit"
                >
                  Отправить заявку
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
