import React from "react" ; 
import {cva, type VariantProps} from "class-variance-authority" ; 

// cva é uma forma de você ganhar tempo ao declarar estilizações de textos e etc... 

export const textVariants = cva("font-sans text-gray-400", {
    variants: {
        variant: {
            "body-sm-bold":"text-sm leading-5 font-semibold ",
            "body-md":"text-base leading-6 font-normal",
            "body-md-bold":"text-base leading-6 font-semibold",
        }
    }, 
    defaultVariants: { 
        variant: "body-md"
    }
}) ; 

// Na interface você declara os tipos das variáveis que você vai utilizar no componente. 

interface TextProps extends VariantProps<typeof textVariants> { 
    as?: keyof React.JSX.IntrinsicElements ; 
    className?: string ; 
    children?: React.ReactNode   
}

export default function Text({
    as="span", 
    variant,
    className, 
    children, 
    ...props}: TextProps) { 
    return React.createElement( 
        as, 
        {
            className:textVariants({variant, className}), 
            ...props
        }, 
        children

    )
}