import { Control, FieldPath } from "react-hook-form";
import z from "zod";

import { authFormSchema } from "@/lib/utils";
import { FormControl, FormField, FormLabel, FormMessage } from "./ui/form";
import { Input } from "./ui/input";


type formSchema = z.infer<ReturnType<typeof authFormSchema>>;

interface CustomInputProps {
    control: Control<formSchema>,
    name: FieldPath<formSchema>,
    label: string,
    placeholder: string
};

const CustomInput = ({ control, name, label, placeholder }: CustomInputProps) => {
    const id = `${name}-form-item`;
    return (
        <FormField 
            control={control}
            name={name}
            render={({ field }) => (
                <div className="flex flex-col gap-1.5 w-full">
                    <FormLabel htmlFor={id} className="text-[14px] leading-[20px] w-full max-w-[280px] font-medium text-[#344054]">
                        {label}
                    </FormLabel>
                    <div className="flex w-full flex-col">
                        <FormControl>
                            {name === 'state' ? (
                                <Input
                                    id={id}
                                    placeholder={placeholder}
                                    className="text-[16px] leading-[24px] placeholder:text-[16px] placeholder:leading-[24px] rounded-lg border border-[#D0D5DD] text-[#101828] placeholder:text-[#667085]"
                                    type="text"
                                    readOnly={true}
                                    { ...field }
                                />
                            ) : (
                                <Input
                                    id={id}
                                    placeholder={placeholder}
                                    className="text-[16px] leading-[24px] placeholder:text-[16px] placeholder:leading-[24px] rounded-lg border border-[#D0D5DD] text-[#101828] placeholder:text-[#667085]"
                                    type={name === 'password' ? 'password' : 'text'}
                                    { ...field }
                                />
                            )}
                        </FormControl>
                        <FormMessage className="text-[12px] leading-[16px] text-red-500 mt-2" />
                    </div>
                </div>
            )}
        />
    );
};

export default CustomInput;