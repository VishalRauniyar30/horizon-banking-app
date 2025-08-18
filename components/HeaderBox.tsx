const HeaderBox = ({ type = 'title', title, subtext, user }: HeaderBoxProps) => {
    return (
        <div className='flex flex-col gap-1'>
            <h1 className='text-[24px] leading-[30px] lg:text-[30px] lg:leading-[38px] font-semibold text-[#101828]'>
                {title}
                {type === 'greeting' && (
                    <span className='text-[#0179FE]'>
                        &nbsp;{user}
                    </span>
                )}
            </h1>
            <p className='text-[14px] leading-[20px] lg:text-[16px] lg:leading-[24px] font-normal text-[#475467]'>
                {subtext}
            </p>
        </div>
    );
};

export default HeaderBox;