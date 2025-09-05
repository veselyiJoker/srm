'use client';

import { cn } from "@lib/utils"
import { mockHeader } from "./mock"
import { ThemeToggler } from "@components/theme-toggler"
import { BurgerMenuItem } from "@components/icons/BurgerMenu";
import { CrossIcon } from "@components/icons/Cross";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Url } from "next/dist/shared/lib/router/router";
import Link from "next/link";


export const Header = () => {
  const [isMenuOpened, setIsMenuOpened] = useState(false);

  const navigation = mockHeader.navigation;
  const pathname = usePathname();

  const getIsActive = (path: Url) => {
    return pathname === path;
  }

  const openMenu = () => {
    setIsMenuOpened(true);

    document.documentElement.style.overflow = 'hidden';
  }

  const closeMenu = () => {
    setIsMenuOpened(false);

    document.documentElement.style.overflow = 'auto';
  }

  const handleOnMenuBtnClick = () => {
    if (isMenuOpened) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  const handleOnLinkClick = () => {
    closeMenu();
  }


  return (
    <header className={cn(
      'fixed w-full top-0 left-0',
      'p-[20px_48px]',
      'bg-[rgba(var(--color-surface-secondary-rgb),.75)]',
      'backdrop-blur-[16px]',
      'z-50',
      'max-[1260px]:px-[10px]',
      'max-[680px]:p-[10px_15px]',
    )}>
      <div className={cn(
        'flex items-center justify-between',
        'w-full max-w-[1410px]',
        'mx-auto',
      )}>
        <button
          className={cn(
            'hidden',
            'p-[10px]',
            'max-[1260px]:block',
            'z-60',
          )}
          onClick={handleOnMenuBtnClick}
        >
          {
            isMenuOpened
              ? <CrossIcon />
              : <BurgerMenuItem /> 
          }
        </button>
        <div className={cn(
          'box-border',
          'max-[1260px]:pt-[60px]',
          'overflow-auto',
          'max-[1260px]:fixed max-[1260px]:top-0 max-[1260px]:left-0',
          'max-[1260px]:w-screen max-[1260px]:h-screen',
          'max-[1260px]:bg-surface-secondary',
          {
            'max-[1260px]:hidden': !isMenuOpened,
          },
        )}>
          <div className={cn(
            'hidden',
            'fixed top-0 left-0',
            'w-full',
            'p-[30px_60px]',
            'bg-surface-secondary',
            'font-medium text-[14px]',
            'max-[1260px]:flex max-[1260px]:items-center',
            'max-[680px]:p-[20px_80px_20px_60px]',
          )}>
            System RM
          </div>

          <div className={cn(
            'flex flex-col justify-between',
          )}>
            <div>
              <nav>
                <ul className={cn(
                  'max-[1260px]:mx-[20px]',
                  'flex',
                  'text-[15px]',
                  'max-[1260px]:text-[13px]',
                  'max-[1260px]:flex-col max-[1260px]:gap-[4px]',
                  'max-[1260px]:p-[10px_20px_20px_20px]',
                )}>
                  {
                    navigation.map((elem, i) => {
                      const isLinkActive = getIsActive(elem.link);

                      return (
                        <li
                          className={cn(
                            'tracking-[0.4px]',
                            'hover:text-primary-hover',
                            {
                              'font-medium hover:text-primary': isLinkActive,
                            }
                          )}
                          key={'header_' + i}
                        >
                          <Link
                            className={cn(
                              'flex justify-center items-center',
                              'p-[16px]',
                              'pl-[8px] pr-[24px]',
                              'max-[1260px]:justify-start',
                              'max-[1260px]:py-[10px]',
                            )}
                            href={ elem.link }
                            onClick={ handleOnLinkClick }
                          >
                            <span className={cn(
                              'mr-[8px]',
                              'w-[8px] h-[8px]',
                              'rounded-full',
                              {
                                'bg-surface-accent': isLinkActive,
                              }
                            )}>
                            </span>
                            <span className={cn(
                            )}>
                              { elem.title }
                            </span>
                          </Link>
                        </li>
                      )
                    })
                  }
                </ul>
              </nav>
            </div>
          </div>

        </div>
        <ThemeToggler />
      </div>
    </header>
  )
}
