import Image from "next/image";
import { redirect } from "next/navigation";

import Sidebar from '@/components/Sidebar';
import MobileNav from '@/components/MobileNav';
import { getLoggedInUser } from "@/lib/actions/user.actions";


export default async function RootLayout({
    children,
} : Readonly<{
    children: React.ReactNode;
}>) {
    const loggedIn = await getLoggedInUser();

    if(!loggedIn) redirect('/sign-in');
    
    return (
        <main className="flex h-screen w-full font-inter">
            <Sidebar user={loggedIn} />
            <div className="flex size-full flex-col">
                <div className="flex h-16 items-center justify-between p-5 shadow-creditcard sm:p-8 md:hidden">
                    <Image src='/icons/logo.svg' width={30} height={30} alt="logo" />
                    <div>
                        <MobileNav user={loggedIn} />
                    </div>
                </div>
                {children}
            </div>
        </main>
    );
};