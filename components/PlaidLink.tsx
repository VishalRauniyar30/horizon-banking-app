import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { PlaidLinkOnSuccess, PlaidLinkOptions, usePlaidLink } from 'react-plaid-link';

import { createLinkToken, exchangePublicToken } from "@/lib/actions/user.actions";
import { Button } from "./ui/button";

const PlaidLink = ({ user, variant }: PlaidLinkProps) => {
    const router = useRouter();
    const [token, setToken] = useState<string | null>('');

    useEffect(() => {
        const getLinkToken = async() => {
            const data = await createLinkToken(user);

            setToken(data?.linkToken ?? null);
        }
        getLinkToken();
    }, [user]);


    const onSuccess = useCallback<PlaidLinkOnSuccess>(async (public_token: string) => {
        await exchangePublicToken({
            publicToken: public_token,
            user
        });

        router.push("/");
    }, [user, router]);

    const config: PlaidLinkOptions = {
        token, onSuccess
    }

    const { open, ready } = usePlaidLink(config)

    return (
        <>
            {variant === 'primary' ? (
                <Button
                    onClick={() => open()}
                    disabled={!ready}
                    className="text-[16px] leading-[24px] rounded-lg border border-[#0179FE] bg-black-gradient font-semibold text-white shadow-form"
                >
                    Connect Bank
                </Button>
            ) : variant === 'ghost' ? (
                <Button
                    onClick={() => open()}
                    variant="ghost"
                    className="flex cursor-pointer items-center justify-center gap-3 rounded-lg px-3 py-7 hover:bg-white lg:justify-start"
                >
                    <Image 
                        src='/icons/connect-bank.svg'
                        alt="connect bank"
                        width={24}
                        height={24}
                    />
                    <p className="hidden text-[16px] font-semibold text-[#344054] xl:block">
                        Connect Bank
                    </p>
                </Button>
            ) : (
                <Button onClick={() => open()} className="flex !justify-start items-center px-3 py-7 mt-4 cursor-pointer gap-3 rounded-lg !bg-transparent flex-row">
                    <Image 
                        src='/icons/connect-bank.svg'
                        alt="connect bank"
                        width={24}
                        height={24}
                    />
                    <p className="text-[16px] font-semibold text-[#344054]">
                        Connect Bank
                    </p>
                </Button>
            )}   
        </>
    )
}

export default PlaidLink