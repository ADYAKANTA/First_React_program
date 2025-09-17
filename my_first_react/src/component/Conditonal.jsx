function Conditional() {
  let name = 'Adya';
  let age = 20;

  return (
    <>
      {age >= 18 ? (
        <p style={{ color: 'green', backgroundColor: 'red' }}>
          {name} is eligible to cast vote.
        </p>
      ) : (
        <p style={{ color: 'yellow', backgroundColor: 'red' }}>
          {name} is not eligible to cast vote.
        </p>
      )}
    </>
  );
}

export default Conditional;