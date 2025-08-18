import Image from 'next/image';
import Link from 'next/link';

import BankCard from './BankCard';
import Category from './Category';
import { countTransactionCategories } from '@/lib/utils';

const RightSidebar = ({ user, transactions, banks }: RightSidebarProps) => {
    const categories: CategoryCount[] = countTransactionCategories(transactions);

    return (
        <aside className='no-scrollbar hidden h-screen max-h-screen flex-col border-l border-[#EAECF0] xl:flex w-[355px] xl:overflow-y-scroll'>
            <section className='flex flex-col pb-8'>
                <div className='h-[120px] w-full bg-gradient-mesh bg-cover bg-no-repeat' />
                <div className='relative flex px-6 max-xl:justify-center'>
                    <div className='flex items-center justify-center absolute -top-8 size-24 rounded-full bg-gray-100 border-8 border-white p-2 shadow-profile'>
                        <span className='text-5xl uppercase font-bold text-[#2E90FA]'>{user.firstName[0]}</span>
                    </div>
                    <div className='flex flex-col pt-24'>
                        <h1 className='text-[24px] capitalize leading-[32px] font-semibold text-[#101828]'>
                            {user.firstName} {user.lastName}
                        </h1>
                        <p className='text-[16px] leading-[24px] font-normal text-[#475467]'>
                            {user.email}
                        </p>
                    </div>
                </div>
            </section>
            <section className='flex flex-col justify-between gap-8 px-6 py-8'>
                <div className='flex w-full justify-between'>
                    <h2 className='text-[18px] leading-[26px] font-semibold text-[#101828]'>
                        My Banks
                    </h2>
                    <Link href='/my-banks' className='flex gap-2 items-center'>
                        <h2 className='text-[14px] leading-[20px] font-semibold text-[#475467]'>
                            See Banks
                        </h2>
                        <Image
                            src='/icons/arrow-left.svg'
                            width={20}
                            height={20}
                            alt='plus'
                            className='-scale-x-100'
                        />
                    </Link>
                </div>
                {banks?.length > 0 && (
                    <div className='relative flex flex-1 flex-col items-center justify-center gap-5'>
                        <div className='relative z-10'>
                            <BankCard
                                key={banks[0].id}
                                account={banks[0]}
                                userName={`${user.firstName} ${user.lastName}`}
                                showBalance={false}
                            />
                        </div>
                        {banks[1] && (
                            <div className='absolute right-0 top-8 z-0 w-[90%]'>
                                <BankCard
                                    key={banks[1].id}
                                    account={banks[1]}
                                    userName={`${user.firstName} ${user.lastName}`}
                                    showBalance={false}
                                />
                            </div>
                        )}
                    </div>
                )}

                <div className='mt-10 flex flex-1 flex-col gap-6'>
                    <h2 className='text-[18px] leading-[26px] font-semibold text-[#101828]'>
                        Top Categories
                    </h2>
                    <div className='space-y-5'>
                        {categories.map((category) => (
                            <Category key={category.name} category={category} />
                        ))}
                    </div>
                </div>
            </section>
        </aside>
    );
};

export default RightSidebar;