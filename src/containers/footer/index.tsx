import { EmailIcon } from "@components/icons/Email"
import { cn } from "@lib/utils"


export const Footer = () => {

  return (
    <footer className={cn(
      'text-[15px]',
      'max-sm:text-[14px]',
    )}>
      <div className={cn(
        'bg-surface-primary',
        'p-[24px_34px]',
        'w-full',
        'max-lg:block',
        'max-[680px]:px-[12px]',
      )}>
        <div className={cn(
          'flex justify-between items-end',
          'max-w-[1155px]',
          'mx-auto',
        )}>
          <div className={cn(
            'max-[680px]:w-[150px]',
          )}>
            <div className={cn(
              'text-[20px]',
            )}>
              <h3 className="font-medium">System RM</h3>
              <p className={cn(
                'text-[12px]',
              )}>
                Автоматизация эксплуатации флота
              </p>
            </div>
          </div>
          <div className={cn(
            'max-[680px]:w-[150px]',
          )}>
            <div>
              <p className={cn('text-secondary text-[10px]')}>
                © 2025 ООО «Система РМ». Все права защищены.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
