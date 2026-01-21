export const Vertical = ({children} : {children : React.ReactNode}) => {
  return (
      <div className="flex-1 border-b border-neutral-100 flex flex-row items-start justify-end pr-2 pt-1">
          <span className="text-xs text-neutral-400">
            {children}
          </span>
      </div>
  )
}
