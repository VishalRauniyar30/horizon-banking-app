'use client';

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { sidebarLinks } from "@/constants";
import { cn } from "@/lib/utils";
import PlaidLink from "./PlaidLink";
import Footer from "./Footer";

const Sidebar = ({ user }: SiderbarProps) => {
    const pathname = usePathname();

    return (
        <section className="sticky left-0 top-0 flex h-screen w-fit flex-col justify-between border-r border-[#EAECF0] bg-white pt-8 text-black max-md:hidden sm:p-4 xl:p-6 2xl:w-[355px]">
            <nav className="flex flex-col gap-4">
                <Link href='/' className="mb-12 cursor-pointer flex items-center gap-2">
                    <Image
                        src='/icons/logo.svg'
                        width={34}
                        height={34}
                        alt="horizon-logo"
                        className="size-[24px] max-xl:size-14"
                    />
                    <h1 className="2xl:text-[26px] 2xl:leading-[32px] font-ibm-plex-serif text-[26px] font-bold text-[#00214F] max-xl:hidden">Horizon</h1>
                </Link>
                {sidebarLinks.map((item) => {
                    const isActive = pathname === item.route || pathname.startsWith(`${item.route}/`)
                    return (
                        <Link 
                            href={item.route} 
                            key={item.label}
                            className={cn(
                                'flex gap-3 items-center py-1 md:p-3 2xl:p-4 rounded-lg justify-center xl:justify-start', 
                                { 'bg-black-gradient': isActive }
                            )}
                        >
                            <div className="relative size-6">
                                <Image 
                                    src={item.imgURL}
                                    alt={item.label}
                                    fill
                                    className={cn({
                                        'brightness-[3] invert-0': isActive
                                    })}
                                />
                            </div>
                            <p className={cn(
                                'text-[16px] leading-[24px] font-semibold text-[#344054] max-xl:hidden', 
                                { "!text-white": isActive }
                                )}
                            >
                                {item.label}
                            </p>
                        </Link>
                    )
                })}
                <PlaidLink user={user} />
            </nav>
            <Footer user={user} />
        </section>
    );
};

export default Sidebar;