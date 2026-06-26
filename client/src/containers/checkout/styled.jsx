import styled from "styled-components";

/* PAGE */
export const CheckoutContainer = styled.div`
  width: 100%;
  min-height: 100vh;

  display: flex;
  justify-content: center;
  align-items: center;

  padding: 40px 20px;

  background: radial-gradient(
    circle at top,
    #0f172a,
    #020617
  );
`;

/* CARD */
export const CheckoutBox = styled.div`
  width: 100%;
  max-width: 520px;

  padding: 45px;

  border-radius: 20px;

  background: rgba(255, 255, 255, 0.06);

  backdrop-filter: blur(12px);

  border: 1px solid rgba(255, 255, 255, 0.1);

  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);

  transition: 0.3s;

  &:hover {
    transform: translateY(-5px);
  }
`;

/* TITLE */
export const Title = styled.h1`
  font-size: 34px;

  text-align: center;

  margin-bottom: 30px;

  color: #60a5fa;

  font-weight: 800;
`;

/* FORM */
export const Form = styled.form`
  display: flex;
  flex-direction: column;

  gap: 20px;
`;

/* INPUT GROUP */
export const InputGroup = styled.div`
  display: flex;
  flex-direction: column;

  gap: 8px;
`;

/* LABEL */
export const Label = styled.label`
  font-size: 15px;

  color: #cbd5e1;

  font-weight: 500;
`;

/* INPUT */
export const Input = styled.input`
  padding: 14px;

  border-radius: 12px;

  border: 1px solid rgba(255, 255, 255, 0.15);

  background: rgba(255, 255, 255, 0.05);

  color: white;

  outline: none;

  transition: 0.3s;

  font-size: 15px;

  &:focus {
    border-color: #3b82f6;

    box-shadow: 0 0 10px rgba(59, 130, 246, 0.4);
  }

  &::placeholder {
    color: #94a3b8;
  }
`;

/* BUTTON */
export const CheckoutBtn = styled.button`
  margin-top: 10px;

  padding: 15px;

  border: none;

  border-radius: 12px;

  background: linear-gradient(
    135deg,
    #3b82f6,
    #2563eb
  );

  color: white;

  font-size: 18px;

  font-weight: 700;

  cursor: pointer;

  transition: 0.3s;

  letter-spacing: 1px;

  &:hover {
    transform: translateY(-2px);

    box-shadow: 0 10px 25px rgba(59, 130, 246, 0.4);
  }
`;