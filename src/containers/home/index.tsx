import { cn } from "@lib/utils"
import { ReactElement } from "react"
import { Carousel } from "@components/carousel"
import { mockHome } from "./mock"
import Link from "next/link"
import Image from "next/image"


interface IHomeProps {
  breadcrumbs: {
    link: string,
    title: string,
  }[],
  title: ReactElement | string,
  content: ReactElement | string,
  button: {
    title: string,
    link: string,
  },
  isStatstics: boolean,
  isCarousel: boolean,
}

export const Home = ({
  breadcrumbs,
  title,
  content,
  button,
  isStatstics,
  isCarousel,
}: IHomeProps) => {
  const statistics = mockHome.statistics;
  
  return (
    <section
      className={cn(
        'px-[20px] my-[105px]',
        'max-[1100px]:mb-[60px]',
        'max-[680px]:mt-[70px]',
        'max-[680px]:mb-[20px]',
        'max-[680px]:px-[10px]',
        {
          'mb-[60px]': !isCarousel,
        },
      )}
    >
      <div
        className={cn(
          'max-w-[1392px]',
          'mx-auto',
        )}
      >
        <div
          className={cn(
            'relative',
            'overflow-hidden',
            'px-[94px] pt-[104px] pb-[120px]',
            'mb-[32px]',
            'rounded-[32px]',
            `bg-surface-primary`,
            'max-lg:bg-position-[370px_bottom] max-lg:bg-size-[648px_379px]',
            'max-md:bg-position-[400px_bottom] max-md:bg-size-[380px_222px]',
            'max-md:bg-position-[calc(100%+30px)_bottom]',
            'max-[1100px]:px-[20px]',
            'max-[1100px]:pb-[160px]',
            'max-[680px]:px-[16px]',
            'max-[680px]:pt-[50px]',
            'max-[680px]:pb-[110px]',
            'max-[680px]:mb-[16px]',
          )}
        >
          <div className={cn('mb-[32px]')}>
            <div className={cn('mb-[16px]')}>
              <ul className={cn(
                'flex',
                'text-[14px]',
                'text-secondary tracking-[0.5px]',
                'max-[1100px]:justify-center',
                'max-[680px]:text-[12px]',
                'max-[680px]:tracking-[0.3px]',
              )}>
                {
                  breadcrumbs.map((elem, i) => {
                    return (
                      <li
                        className={cn(
                          {
                            'text-primary': i === 0,
                          }
                        )}
                        key={'home_breadcrumbs_' + i}
                      >
                        <Link href={ elem.link }>
                          { elem.title }
                        </Link>
                        {
                          i !== breadcrumbs.length - 1
                            ? <span className={cn('mx-2')}>/</span>
                            : ''
                        }
                      </li>
                    )
                  })
                }
              </ul>
            </div>

            <h1 className={cn(
              'max-w-[560px]',
              'mb-[16px]',
              'text-[48px] leading-[110%]',
              'font-medium tracking-[1.5px]',
              'max-[1100px]:text-center',
              'max-[1100px]:mx-auto',
              'max-[680px]:max-w-[325px]',
              'max-[680px]:text-[32px]',
            )}>
              { title }
            </h1>
            <p className={cn(
              'text-secondary tracking-[0.8px]',
              'max-w-[560px]',
              'max-[1100px]:mx-auto',
              'max-[1100px]:text-center',
              'max-[680px]:text-[12px]',
              'max-[680px]:max-w-[325px]',
            )}>
              { content }
            </p>

            {
              isStatstics && (
                <ul className={cn(
                  'flex gap-[16px] flex-wrap justify-center',
                  'max-w-[530px]',
                  'mt-[32px]',
                  'text-[14px] text-center',
                  'max-[1100px]:mx-auto',
                  'max-[680px]:gap-[8px]',
                )}>
                  {      
                    statistics.map((elem, i) => {
                      return (
                        <li
                          className={cn(
                            'p-[20px_32px]',
                            'rounded-[24px]',
                            'bg-surface-third',
                            'w-[166px]',
                            'max-[680px]:flex max-[680px]:flex-col max-[680px]:justify-center',
                            'max-[680px]:w-[100px] max-[680px]:h-[100px]',
                            'max-[680px]:p-[10px]',
                          )}
                          key={'home_statistics_' + i}
                        >
                          <h3 className={cn(
                            'mb-[8px]',
                            'text-[32px] font-bold tracking-[1px]',
                            'max-[680px]:text-[20px]',
                            'max-[680px]:mb-[4px]',
                          )}>
                            { elem.title }
                          </h3>
                          <p className={cn(
                            'text-secondary tracking-[0.8px]',
                            'max-[680px]:text-[12px]',
                          )}>
                            { elem.content }
                          </p>
                        </li>
                      )
                    })
                  }
                </ul>
              )
            }
          </div>
          <Link
            className={cn(
              'block',
              'w-fit',
              'px-[32px] py-[16px]',
              'rounded-[12px]',
              'bg-surface-accent',
              'text-[#fff] leading-[21px]',
              'duration-[0.4s]',
              'hover:bg-[#1d20ee]',
              'max-[1100px]:mx-auto',
              'max-[680px]:text-[12px]',
            )}
            href='#contactsForm'
          >
            { button.title }
          </Link>
          <div className={cn(
            'ocean',
            'h-[100px]',
            'max-[680px]',
          )}>
            <div className="wave"></div>
            <div className="wave"></div>
            <div className="wave"></div>
          </div>
          <div className={cn(
            'boat',
            'absolute bottom-[25px] right-[70px]',
            'w-[490px] h-[177px]',
            'max-[1280px]:w-[350px] max-[1280px]:h-[126px]',
            'max-[1280px]:bottom-[30px]',
            'max-[1100px]:hidden',
          )}>
            <Image
              className={cn(
                'w-full h-full',
              )}
              src='/images/ship2.webp'
              alt=''
              width='443'
              height='169'
            />
          </div>
        </div>
        {
          isCarousel && (
            <Carousel />
          )
        }
      </div>
    </section>
  )
}
