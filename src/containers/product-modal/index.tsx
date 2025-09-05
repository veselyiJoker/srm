'use client'

import { CrossIcon } from "@components/icons/Cross";
import { cn } from "@lib/utils";

const ProductModal = ({
  isOpened,
  title,
  content,
  list,
  onClose,
}: any) => {

  return (
    isOpened && (
      <div className={cn(
        'fixed top-0 left-0 w-full h-full',
        'bg-[rgba(0,0,0,.5)]',
        'backdrop-blur-[8px]',
        'z-50',
        'flex items-center justify-center',
      )}>
        <div
          className={cn(
            'relative',
            'bg-product-modal',
            'p-[40px]',
            'max-w-[600px] w-full max-h-[calc(100vh-30px)]',
            'm-[15px]',
            'rounded-[24px]',
            'overflow-auto',
          )}
        >
          <div>
            <h2 className={cn(
              'text-[26px] font-medium',
              'leading-[130%]',
              'mb-[20px] pr-[40px]',
              'tracking-[0.5px]',
              'max-[680px]:text-[20px]',
            )}>
              { title }
            </h2>
            <button
              className="absolute top-[16px] right-[16px] p-[20px] cursor-pointer"
              onClick={ () => onClose() }
            >
              <CrossIcon />
            </button>
          </div>
          <p className={cn(
            'text-secondary',
            'tracking-[0.5px]',
            'mb-[20px]',
            'max-[680px]:text-[14px]',
          )}>
            { content }
          </p>
          <ul className={cn(
            'mb-[30px]',
            '[&>li]:relative',
            '[&>li]:before:content-["✔"]',
            '[&>li]:before:absolute [&>li]:before:left-[0px]',
            '[&>li]:before:flex [&>li]:before:justify-center [&>li]:before:items-center',
            '[&>li]:before:w-[25px] [&>li]:before:h-[25px]',
            '[&>li]:before:text-[#fff] [&>li]:before:text-[10px]',
            '[&>li]:before:bg-surface-accent',
            '[&>li]:before:rounded-full',
            'max-[680px]:text-[14px]',
          )}>
            {
              list?.map((elem: any, i: number) => {
                return (
                  <li
                    className={cn(
                      'p-[12px_12px_12px_50px]',
                      'mb-[10px]',
                      'border-b-[1px]',
                      'border-icon-primary',
                      
                    )}
                    key={'product_modal_list_item_' + i}
                  >
                    <p>
                      { elem.content }
                    </p>
                  </li>
                )
              })
            }
          </ul>
          <button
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
              'cursor-pointer',
            )}
            onClick={ () => onClose() }
          >
            Закрыть
          </button>
        </div>
      </div>
    )
  );
};

export default ProductModal;

