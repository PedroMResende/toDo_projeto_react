// cva é um trem que cê cria variantes que já entram como props já no className, e você não precisa ficar editando toda vez e tal. 

import React from "react" ; 
import Text from "./text" ; 
import Icon from "./icon" ; 
import {cva, type VariantProps} from "class-variance-authority"; 
import SpinnerIcon from "../assets/icons/spinner.svg?react"

export const buttonVariants = cva(`
    flex justify-center items-center cursor-pointer
    transition rounded-lg group gap-2`
    , { 
        variants: { 
            variant: { 
                primary: "bg-gray-200 hover:bg-pink-light", 

            }, 
            size: { 
                md: "h-14 py-4 px-5"
            }, 
            disabled: { 
                true: "opacity-50 pointer-events-none"
            }, 
            handling: { 
                true: "pointer-events-none" ,
            }
        }, 
        defaultVariants: { 
            variant: "primary", 
            size:"md", 
            disabled: false, 
            handling: false, 
        }
    }
) ; 

export const buttonIconVariants = cva("transition", 
    { 
        variants: { 
            variant: { 
                primary: "fill-pink-base"
            }, 
            size: {
                md: "w-5 h-5"
            }
        }, 
        defaultVariants: { 
            variant:"primary", 
            size:"md"
        }
    }
) ; 

export const buttonTextVariants = cva("", { 
    variants: { 
        variant: { 
            primary:"text-gray-400" 
        }
    }, 
    defaultVariants: { 
        variant: "primary" 
    }
})

// propriedade do Omit, paga tudo que é do botão, mas omita o size e o disabled, porque tava dando conflito com nossos variants. 

interface ButtonProps extends
 Omit<React.ComponentProps<"button">, "size" | "disabled">, VariantProps<typeof buttonVariants> { 
    icon?: React.ComponentProps<typeof Icon>["svg"] ; 
    handling?: boolean
}

export default function Button({
    variant, 
    size, 
    disabled,
    className, 
    children, 
    handling,
    icon, 
    ...props
}: ButtonProps) { 
    return ( 
        <button className={buttonVariants({
            variant,
            size,
            disabled, 
            className, 
            handling
        })}{...props}>
            {icon && <Icon
                 svg={handling ? SpinnerIcon : icon}
                 animate={handling}
                 className={
                    buttonIconVariants({variant, size})
                    }/>
            }
            <Text 
            variant="body-md-bold"
            className={
                buttonTextVariants({variant})
            }> 
                {children}
            </Text>     
        </button>
    )
}
