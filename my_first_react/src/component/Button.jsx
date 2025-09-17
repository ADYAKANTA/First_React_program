import { memo } from "react";

function Button({ handelClick, text }) {
  console.log('Button Called');
  return (
    <>
      <button onClick={handelClick}>{text}</button>
    </>
  )

}
export default memo(Button)