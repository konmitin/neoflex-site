import "./ButtonPrimary.scss"

interface ButtonPrimaryProps {
  text: string;
}

function ButtonPrimary({ text }: ButtonPrimaryProps) {
  return (
    <>
      <button className="button button_primary">{text}</button>
    </>
  );
}

export default ButtonPrimary;
