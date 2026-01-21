export const Horizontal = ({day,date} : {day : string,date:number}) => {
  return (
      <div
          className="h-full border-r min-w-25 shrink-0 flex-1 border-neutral-200 flex flex-col items-center justify-center">
          <span className="text-xs text-neutral-500">{day}</span>
          {date === 17 ? <span className="text-sm bg-neutral-900 rounded-full size-6 flex flex-row justify-center items-center text-white">17</span> : <span className="text-sm ">{date}</span>}
          
      </div>
  )
}
