export interface ButtonProps {
  children: any;
}

const Button = ({ children }: ButtonProps) => {
  return <button className="button">
    {children}
  </button>
}

export default Button;
