export const TitleLogo = ({ title, caption, className }) => {
  return (
    <div className={`${className}  title-logo`}>
      {title}
      <span>{caption}</span>
    </div>
  )
}

export const TitleSm = ({ title }) => {
  return <h2 className='titleSm'>{title}</h2>
}
export const Title = ({ title, className }) => {
  return <h1 className={`${className} title`}>{title}</h1>
}
