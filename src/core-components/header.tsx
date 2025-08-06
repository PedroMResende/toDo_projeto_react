import Logo from "../assets/images/logo.svg?react" ; 
import Container from "../components/container";
import Text from "../components/text";

export default function Header() { 
    return ( 
        <Container as ="header" className="mt-3 md:mt-20">
            <Logo className="h-9 md:h-12"/>
            <Text variant={"body-md-bold"}>ToDoList</Text>
        </Container>
    )
}