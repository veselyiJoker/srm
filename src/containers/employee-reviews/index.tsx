'use client';

import { cn } from "@lib/utils"
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { ArrowSmallIcon } from "@components/icons/ArrowSmall";
import { mockEmployee } from "./mock";
import Image from "next/image";
import 'swiper/css';
import 'swiper/css/navigation';


export const EmployeeReviews = () => {
  const review = mockEmployee.review;

  return (
    <section className={cn(
      'px-[30px] mb-[105px]',
      'text-[15px]',
      'max-sm:text-[14px]',
      'max-[680px]:mb-[40px]',
    )}>
      <div className={cn(
        'max-w-[1275px]',
        'mx-auto',
        'rounded-[32px]',
      )}>
        <div className={cn(
          'mb-[32px]',
          'text-center',
          'max-[680px]:mb-[16px]',
        )}>
          <h2 className={cn(
            'text-[32px] font-medium',
            'mb-[5px]',
            'tracking-[1.5px]',
            'max-[680px]:text-[20px]',
          )}>
            Команда профессионалов
          </h2>
          <p className={cn(
            'text-[17px] text-secondary',
            'tracking-[1px]',
            'max-[680px]:text-[14px]',
          )}>
            Глубокий опыт в морском бизнесе
          </p>
        </div>
        <div className={cn(
          'relative',
          'px-[60px]',
          'max-[800px]:max-w-[600px]',
          'max-[800px]:mx-auto',
          'max-[680px]:mx-[20px]',
          'max-[680px]:px-0',
        )}>
          <Swiper
            className={cn(
              'mySwiper',
            )}
            breakpoints={{
              1100: {
                slidesPerView: 3,
              },
              800: {
                slidesPerView: 2,
              }
            }}
            slidesPerView={1}
            spaceBetween={20}
            loop={true}
            modules={[Navigation]}
            navigation={{
              nextEl: ".reviews-slider-btn-next",
              prevEl: ".reviews-slider-btn-prev",
            }}
          >
            {
              review.map((elem, i) => {
                return (
                  <SwiperSlide
                    className={cn(
                      'self-center',
                    )}
                    key={'employee_slide_' + i}
                  >
                    <div className={cn(
                      'p-[40px] m-auto',
                      'rounded-[32px]',
                      'bg-surface-primary',
                    )}>
                      <div className={cn(
                        'flex flex-col items-center',
                      )}>
                        <div className={cn(
                          'w-[48px] h-[48px]',
                          'mb-[16px]',
                          'rounded-full',
                          'bg-[#fff]',
                          'overflow-hidden',
                        )}>
                          <Image
                            className={cn(
                              'object-cover'
                            )}
                            src={elem.image}
                            alt=''
                            width='59'
                            height='59'
                          />
                        </div>
                        <div className={cn('tracking-[0.6px]')}>
                          <p className={cn(
                            'mb-[8px]',
                            'text-primary text-[20px] font-medium text-center',
                            'tracking-[1px]',
                            'max-[680px]:text-[16px]',
                          )}>
                            { elem.name }
                          </p>
                          <p className={cn('text-[13px] text-secondary tracking-[1px] text-center mb-[24px]')}>
                            { elem.date }
                          </p>
                          <p className={cn('text-[13px] text-accent text-center')}>
                            { elem.subtitle }
                          </p> 
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                )
              })
            }
          </Swiper>
          <div className={cn(
            'absolute left-[0px] top-[50%] mt-[-20px]',
            'flex justify-center items-center',
            'w-[40px] h-[40px]',
            'bg-surface-accent',
            'text-[#fff]',
            'rounded-full',
            'reviews-slider-btn-prev',
            'duration-[0.4s]',
            'cursor-pointer',
            'hover:bg-[#1d20ee]',
            'z-10',
            'max-sm:left-[-20px]',
          )}>
            <span>
              <ArrowSmallIcon />
            </span>
          </div>
          <div className={cn(
            'absolute right-[0px] top-[50%] mt-[-20px]',
            'flex justify-center items-center',
            'w-[40px] h-[40px]',
            'bg-surface-accent',
            'text-[#fff]',
            'rounded-full',
            'reviews-slider-btn-next',
            'duration-[0.4s]',
            'cursor-pointer',
            'hover:bg-[#1d20ee]',
            'z-10',
            'max-sm:right-[-20px]',
          )}>
            <span className={cn('rotate-[180deg]')}>
              <ArrowSmallIcon />
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
