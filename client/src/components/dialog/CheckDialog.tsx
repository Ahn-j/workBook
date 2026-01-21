import { useEffect, useRef } from "react";

type Props = {
  open: boolean;
  message: string;
  onClose: () => void;
};

export const CheckDialog = ({ open, message, onClose }: Props) => {
  const confirmBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    console.log("confirmBtnRef.current? : ", confirmBtnRef.current);
    if (open) {
      confirmBtnRef.current?.focus();
    }
  }, [open]);

  if (!open) return null;
  return (
    <div
      style={{
        position: "fixed",
        inset: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "rgba(0, 0, 0, 0.4)",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          color: "black",
          padding: "16px",
          borderRadius: "8px",
          width: "280px",
        }}
      >
        <p>{message}</p>
        <button ref={confirmBtnRef} onClick={onClose}>
          확인
        </button>
      </div>
    </div>
  );
};
