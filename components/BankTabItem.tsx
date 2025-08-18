"use client";

import { useRouter, useSearchParams } from 'next/navigation';

import { cn, formUrlQuery } from '@/lib/utils';

const BankTabItem = ({ account, appwriteItemId }: BankTabItemProps) => {
    const searchParams = useSearchParams();
    const router = useRouter();
    const isActive = appwriteItemId === account.appwriteItemId;

    const handleBankChange = () => {
        const newUrl = formUrlQuery({
            params: searchParams.toString(),
            key: "id",
            value: account.appwriteItemId
        });
        router.push(newUrl, { scroll: false });
    };

    return (
        <div 
            onClick={handleBankChange}
            className={cn(`gap-[18px] cursor-pointer flex px-2 sm:px-4 py-2 transition-all`, {
                ' border-b-2 border-[#1570EF]': isActive
            })}
        >
            <p className={cn(`text-[16px] leading-[24px] line-clamp-1 flex-1 font-medium text-[#667085]` ,{
                'border-[#1570EF]': isActive
            })}>
                {account.name}
            </p>
        </div>
    )
}

export default BankTabItem