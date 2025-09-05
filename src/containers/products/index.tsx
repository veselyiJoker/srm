'use client';

import { useState } from "react";
import { cn, getScrollbarWidth } from "@lib/utils"
import { mockProducts } from "./mock";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { ArrowSmallIcon } from "@components/icons/ArrowSmall";
import ProductModal from "@containers/product-modal";


export const Products = () => {
  const [productModalState, setProductModalState] = useState({ isOpened: false });

  const products = mockProducts.products;

  const onOpenProductModalBtnClick = (state: any) => {
    const scrollbarWidth = getScrollbarWidth();

    setProductModalState(state);
    
    document.documentElement.style.overflow = 'hidden';
    document.documentElement.style.marginRight = scrollbarWidth + 'px';
  }

  const onCloseProductModalBtnClick = () => {
    setProductModalState({ isOpened: false });
    document.documentElement.style.overflow = 'auto';
    document.documentElement.style.marginRight = '0px';
  }

  return (
    <section className={cn(
      'px-[20px]',
      'mb-[105px]',
      'max-[680px]:mb-[30px]',
    )}>
      <div className={cn(
        'mb-[32px]',
        'max-w-[1190px]',
        'mx-auto',
        'max-[680px]:mb-[10px]',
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
          Наши продукты
        </h2>
        <p
          className={cn(
            'text-[17px] text-secondary text-center',
            'tracking-[1px]',
            'max-[680px]:text-[14px]',
            'max-[680px]:tracking-[0.4px]',
          )}
        >
          Собственные разработки и продукты
        </p>
      </div>
      <div className={cn(
        'overflow-x-auto',
        '[&::-webkit-scrollbar]:w-[0px]'
      )}>
        <div className={cn(
          'max-w-[1340px]',
          'mx-auto',
          'relative',
          'px-[60px]',
          'max-sm:px-0',
          'max-[1000px]:max-w-[600px]',
          'max-[680px]:mx-[20px]',
        )}>
          <Swiper
            className={cn(
              'mySwiper',
            )}
            breakpoints={{
              1250: {
                slidesPerView: 3,
              },
              1000: {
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
              products.map((elem, i) => {
                return (
                  <SwiperSlide
                    className={cn(
                      'self-center',
                    )}
                    key={'employee_slide_' + i}
                  >
                    <div
                      className={cn(
                        'flex flex-col justify-between',
                        'min-h-[390px]',
                        'p-[40px]',
                        'rounded-[32px]',
                        'bg-surface-primary',
                        'text-secondary',
                        'max-[680px]:min-h-[200px]',
                        'max-[680px]:p-[30px]',
                      )}
                      key={'products_' + i}
                    >
                      <div className={cn(
                        'max-[680px]:mb-[15px]',
                      )}>
                        <div className={cn(
                          'mb-[18px]',
                          'text-[14px] text-primary',
                        )}>
                          <h3 className={cn(
                            'mb-[8px]',
                            'text-[26px] font-medium',
                            'tracking-[1px]',
                            'leading-[130%]',
                            'max-[680px]:text-[18px]',
                          )}>
                            { elem.title }
                          </h3>
                        </div>
                        <p className={cn(
                          'max-[680px]:text-[12px]',
                        )}>
                          { elem.content }
                        </p>
                      </div>
                      <div>
                        {
                          elem?.modal
                            ? <button
                                className={cn(
                                  'w-max',
                                  'p-[12px_20px]',
                                  'rounded-[12px]',
                                  'bg-surface-accent',
                                  'text-[#fff] text-[13px] tracking-[1px]',
                                  'max-[680px]:text-[12px]',
                                  'mb-[20px]',
                                  'cursor-pointer',
                                  'duration-[0.4s]',
                                  'hover:bg-[#1d20ee]',
                                  'max-[680px]:text-[11px]',
                                  'max-[680px]:p-[10px_16px]',
                                )}
                                onClick={
                                  () => onOpenProductModalBtnClick({
                                    isOpened: true,
                                    ...elem.modal,
                                  })
                                }
                              >
                                Подробнее
                              </button>
                            : null
                        }
                        <ul className={cn(
                          'flex',
                        )}>
                          <li>
                            <p className={cn(
                              'p-[8px_16px]',
                              'rounded-[20px]',
                              'bg-surface-secondary',
                              'text-[12px] font-medium text-primary',
                              'max-[680px]:text-[11px]',
                            )}>
                              { elem.type }
                            </p>
                          </li>
                        </ul>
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
      <ProductModal
        { ...productModalState }
        onClose={ onCloseProductModalBtnClick }
      />
    </section>
  )
}
