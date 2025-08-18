import Image from "next/image";
import { useRouter } from "next/navigation";

import { logoutAccount } from "@/lib/actions/user.actions";

const Footer = ({ user, type = 'desktop' }: FooterProps) => {
    const router = useRouter();
    const handleLogout = async () => {
        const loggedOut = await logoutAccount();

        if(loggedOut) router.push('/sign-in');
    };

    return (
        <footer className="flex cursor-pointer items-center justify-between gap-2 py-6">
            <div className={`flex size-10 items-center justify-center rounded-full bg-[#EAECF0] ${type === 'desktop' && 'max-xl:hidden'}`}>
                <p className="text-xl uppercase font-bold text-[#344054]">
                    {user.firstName[0]}
                </p>
            </div>
            <div className={`flex flex-1 flex-col justify-center ${type === 'desktop' && "max-xl:hidden"}`}>
                <h1 className="text-[14px] leading-[20px] truncate text-[#344054] font-semibold">
                    {user.firstName} {user.lastName}
                </h1>
                <p className="text-[14px] leading-[20px] truncate text-[#475467] font-normal">
                    {user.email}
                </p>
            </div>
            <div className="relative size-5 max-xl:w-full max-xl:flex max-xl:justify-center max-xl:items-center" onClick={handleLogout}>
                <Image src='/icons/logout.svg' fill alt="logout" />
            </div>
        </footer>
    );
};

export default Footer;