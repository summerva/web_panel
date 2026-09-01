const Button = (props) => {
  const { children, type = "button", className = "", ...rest } = props;
  return (
    <button type={type} className={`button ${className}`} {...rest}>
      {children}
    </button>
  );
};

export default Button;
