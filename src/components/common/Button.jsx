import React from "react";

function Button({ onClick, children }) {
  return (
    <button className="btn btn-primary mr-4 mt-4" onClick={onClick}>
      {children}
    </button>
  );
}

export default Button;
