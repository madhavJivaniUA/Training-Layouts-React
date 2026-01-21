import { cn } from "../../../../lib/utils"

export const CalenderItem = ({children,className} : {children : React.ReactNode, className? : string}) => {
  return (
      <div className={cn("h-6 w-full flex flex-row justify-center items-center",className)}>
        {children}
      </div>
  )
}
