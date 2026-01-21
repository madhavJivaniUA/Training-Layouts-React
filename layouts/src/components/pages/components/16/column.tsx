export const Column = ({children} : {children? : React.ReactNode}) => {
  return (
      <div
          className="h-full border-r min-w-25 shrink-0 flex-1 border-neutral-200 flex flex-col items-center justify-center relative isolate">
            {children}
      </div>
  )
}
