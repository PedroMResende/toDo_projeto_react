import Text from "../components/text" ;
import Icon from "../components/icon" ; 
import Badge from "../components/badge" ;
import Button from "../components/button" ; 
import ButtonIcon from "../components/button-icon" ; 
import Input from "../components/input";
import Card from "../components/card" ;
import Container from "../components/container";
import Skeleton from "../components/skeleton";
import InputCheckbox from "../components/input-checkbox";

// Transformando ícones em componentes react. Vá na pasta ícones que está melhor explicado
import TrashIcon from "../assets/icons/trash.svg?react";
import PencilIcon from "../assets/icons/pencil.svg?react" ; 
import CheckIcon from "../assets/icons/check.svg?react" ; 
import PlusIcon from "../assets/icons/plus.svg?react" ; 
import SpinnerIcon from "../assets/icons/spinner.svg?react" ; 
import XIcon from "../assets/icons/x.svg?react" ;



export default function PageComponent() { 
      return ( 
    
   <Container> 

    <div className="grid gap-10">
      <div className="m-2 flex flex-col gap-2">
        <Text
          variant="body-md-bold"
          className="text-pink-base">
          Olá mundo.
        </Text>
        <Text
          variant="body-md"
          className="text-pink">
          Olá mundo.
        </Text>
        <Text>
          Levar o dog pra teste.
        </Text>
      </div>
    <div className="flex gap-1">
      <Icon svg={TrashIcon}/>
      <Icon svg={PencilIcon}/>
      <Icon svg={CheckIcon}/>
      <Icon svg={PlusIcon}/>
      <Icon svg={SpinnerIcon} animate/>
      <Icon svg={XIcon}/>
    </div>


    <div className="flex gap-2"> 
      <Badge variant={"secondary"}>
        2
      </Badge>
      <Badge variant={"primary"}>
        2 de 5
      </Badge>
      <Badge loading></Badge>
    </div>
    <div>
      <Button
      icon={PlusIcon}
      handling
      > Criando...
      </Button>
    </div>
    <div className=" flex gap-2 m-2">
      <ButtonIcon icon={TrashIcon}/>
      <ButtonIcon icon={TrashIcon} variant="secondary"/>
      <ButtonIcon icon={TrashIcon} variant="terciary" />
      <ButtonIcon icon={TrashIcon} disabled />
      <ButtonIcon icon={TrashIcon} handling />
    </div>
    <div> 
      <Input/>
    </div>

    <div className="flex gap-3">
      <InputCheckbox/>
      <InputCheckbox loading/>
    </div>

    <div>
      <Card size="md">asdasd</Card>
    </div>


    <div className="space-y-2">
      <Skeleton className="h-6"/>
      <Skeleton className="h-6"/>
      <Skeleton className="h-6 w-96"/>
    </div>
    </div>
    </Container> 
   
  )
}