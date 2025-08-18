"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import Link from "next/link";

import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "./ui/sheet";
import { sidebarLinks } from "@/constants";
import { cn } from "@/lib/utils";
import Footer from "./Footer";

const MobileNav = ({ user }: MobileNavProps) => {
    const pathname = usePathname();
    return (
        <section className="w-full max-w-[264px]">
            <Sheet>
                <SheetTrigger>
                    <Image 
                        src='/icons/hamburger.svg'
                        width={30}
                        height={30}
                        alt="menu"
                        className="cursor-pointer"
                    />
                </SheetTrigger>
                <SheetContent side="left" className="border-none bg-white">
                    <SheetTitle className="text-black"></SheetTitle>
                    <Link href='/' className="cursor-pointer flex items-center gap-1 px-4">
                        <Image
                            src='/icons/logo.svg'
                            width={34}
                            height={34}
                            alt="Horizon Logo"
                        />
                        <h1 className="text-[26px] leading-[32px] font-ibm-plex-serif font-bold text-[#00214F]">Horizon</h1>
                    </Link>
                    <div className="flex h-[calc(100vh-72px)] flex-col justify-between overflow-y-auto">
                        <SheetClose asChild>
                            <nav className="flex h-full px-4 flex-col gap-6 pt-16 text-white">
                                {sidebarLinks.map((item) => {
                                    const isActive = pathname === item.route || pathname.startsWith(`${item.route}/`)

                                    return (
                                        <SheetClose asChild key={item.route}>
                                            <Link 
                                                href={item.route} 
                                                key={item.label}
                                                className={cn(
                                                    'flex gap-3 items-center p-4 rounded-lg w-full max-w-64', 
                                                    { 'bg-black-gradient': isActive }
                                                )}
                                            >
                                                <Image 
                                                    src={item.imgURL}
                                                    alt={item.label}
                                                    width={20}
                                                    height={20}
                                                    className={cn({
                                                        'brightness-[3] invert-0' : isActive
                                                    })}
                                                />
                                                <p className={cn('text-[16px] leading-[24px] font-semibold text-[#344054]',
                                                    { 'text-white': isActive }
                                                )}>
                                                  {item.label}  
                                                </p>
                                            </Link>
                                        </SheetClose>
                                    )
                                })}
                            </nav>
                        </SheetClose>
                        <Footer user={user} type="mobile" />
                    </div>
                </SheetContent>
            </Sheet>
        </section>
    );
};

export default MobileNav;