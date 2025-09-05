import { cn } from "@lib/utils"
import { mockCarousel } from "./mock"


export const Carousel = () => {
  const carousel = mockCarousel.carousel;
  
  return (
    <div className={cn(
      'max-w-[1360px]',
      'overflow-hidden',
      'mx-auto',
      'py-[10px]',
      'mask-[linear-gradient(90deg,_transparent_0px,_rgb(0,0,0)_15%,_rgb(0,0,0)_85%,_transparent)]',
      'hover:[&_.carousel-items-wrapper]:[animation-play-state:paused]',
    )}>
      <div className={cn(
        'flex flex-nowrap',
        'min-w-[200%]',
      )}>
        <ul className={cn(
          'flex flex-nowrap gap-[10px]',
          'px-[5px]',
          'animate-[carousel_75s_linear_infinite]',
          'carousel-items-wrapper',
        )}>
          {
            carousel.map((elem, i) => {
              return (
                <li
                  className={cn(
                    'flex items-center',
                    'py-[17px] px-[24px]',
                    'bg-surface-primary',
                    'text-[14px] font-medium',
                    'rounded-[50px]',
                    'whitespace-nowrap',
                    'duration-[0.4s]',
                    'cursor-pointer',
                    'tracking-[0.4px]',
                    'hover:translate-y-[-5px]',
                    'max-[680px]:p-[12px_16px]',
                    'max-[680px]:text-[12px]',
                  )}
                  key={'carousel_fl_' + i}
                >
                  <div className={cn(
                    'w-[24px] h-[24px]',
                    'mr-[8px]',
                  )}>
                    { elem.icon }
                  </div>
                  { elem.content }
                </li>
              )
            })
          }
        </ul>
        <ul className={cn(
          'flex flex-nowrap gap-[10px]',
          'px-[5px]',
          'animate-[carousel_75s_linear_infinite]',
          'carousel-items-wrapper',
        )}>
          {
            carousel.map((elem, i) => {
              return (
                <li
                  className={cn(
                    'flex',
                    'py-[17px] px-[24px]',
                    'bg-surface-primary',
                    'text-[14px] font-medium',
                    'rounded-[50px]',
                    'whitespace-nowrap',
                    'duration-[0.4s]',
                    'cursor-pointer',
                    'tracking-[0.4px]',
                    'hover:translate-y-[-5px]',
                    'max-[680px]:p-[12px_16px]',
                    'max-[680px]:text-[12px]',
                  )}
                  key={'carousel_sl_' + i}
                >
                  <div className={cn(
                    'w-[24px] h-[24px]',
                    'mr-[8px]',
                  )}>
                    { elem.icon }
                  </div>
                  { elem.content }
                </li>
              )
            })
          }   
        </ul>
      </div>
    </div>
  )
}
